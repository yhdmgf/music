package cn.toside.music.mobile.utils;

import android.content.Context;
import android.content.SharedPreferences;
import android.util.Base64;
import android.util.Xml;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import org.json.JSONArray;
import org.json.JSONObject;
import org.xmlpull.v1.XmlPullParser;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.URI;
import java.net.URLDecoder;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

import okhttp3.Credentials;
import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;

/**
 * WebDAV 快照备份：负责与远程目录交互（列目录 / 上传 / 下载 / 清理旧快照 / 测试连接）。
 * 备份压缩包的打包与解析在 JS 侧完成。
 */
public class WebDavBackupModule extends ReactContextBaseJavaModule {
  private static final String PREFS = "qmusic_webdav_backup";
  private static final String KEY_CONFIG = "config";
  private static final long MAX_DOWNLOAD = 64L * 1024 * 1024;
  private static final long MAX_UPLOAD = 64L * 1024 * 1024;

  private final ReactApplicationContext context;
  private final ExecutorService executor = Executors.newSingleThreadExecutor();
  private final OkHttpClient client = new OkHttpClient.Builder()
      .connectTimeout(20, TimeUnit.SECONDS)
      .writeTimeout(120, TimeUnit.SECONDS)
      .readTimeout(120, TimeUnit.SECONDS)
      .build();

  WebDavBackupModule(ReactApplicationContext context) {
    super(context);
    this.context = context;
  }

  @Override public String getName() { return "WebDavBackupModule"; }

  private SharedPreferences prefs() {
    return context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
  }

  private JSONObject defaults() {
    try {
      return new JSONObject()
          .put("endpoint", "https://dav.jianguoyun.com/dav/")
          .put("username", "")
          .put("password", "")
          .put("directory", "NewToolBoxBackup")
          .put("maxSnapshots", 20);
    } catch (Exception e) {
      return new JSONObject();
    }
  }

  private JSONObject normalizeConfig(JSONObject raw) throws Exception {
    JSONObject base = defaults();
    JSONObject input = raw == null ? new JSONObject() : raw;
    String endpoint = input.optString("endpoint", base.optString("endpoint")).trim();
    String username = input.optString("username", "").trim();
    String password = input.optString("password", "");
    String directory = input.optString("directory", base.optString("directory")).trim();
    int maxSnapshots = input.optInt("maxSnapshots", base.optInt("maxSnapshots"));
    while (endpoint.endsWith("/")) endpoint = endpoint.substring(0, endpoint.length() - 1);
    URI uri = new URI(endpoint);
    String scheme = uri.getScheme();
    String host = uri.getHost();
    if (scheme == null || host == null || (!scheme.equalsIgnoreCase("https")
        && !(scheme.equalsIgnoreCase("http") && ("localhost".equals(host) || "127.0.0.1".equals(host))))) {
      throw new IllegalArgumentException("服务器地址必须使用 HTTPS（本机地址可用 HTTP）");
    }
    if (username.isEmpty()) throw new IllegalArgumentException("请填写用户名（坚果云为登录邮箱）");
    if (password.isEmpty()) throw new IllegalArgumentException("请填写应用密码");
    while (directory.startsWith("/")) directory = directory.substring(1);
    while (directory.endsWith("/")) directory = directory.substring(0, directory.length() - 1);
    if (directory.contains("..")) throw new IllegalArgumentException("远端备份目录格式错误");
    if (maxSnapshots < 0) maxSnapshots = 0;
    if (maxSnapshots > 200) maxSnapshots = 200;
    return new JSONObject()
        .put("endpoint", endpoint)
        .put("username", username)
        .put("password", password)
        .put("directory", directory.isEmpty() ? "NewToolBoxBackup" : directory)
        .put("maxSnapshots", maxSnapshots);
  }

  private JSONObject savedConfig() {
    try {
      String value = prefs().getString(KEY_CONFIG, null);
      return value == null ? defaults() : normalizeConfig(new JSONObject(value));
    } catch (Exception e) {
      return defaults();
    }
  }

  private JSONObject resolveConfig(String raw) throws Exception {
    if (raw == null || raw.trim().isEmpty()) return savedConfig();
    return normalizeConfig(new JSONObject(raw));
  }

  @ReactMethod public void getConfig(Promise promise) {
    executor.execute(() -> {
      try { promise.resolve(savedConfig().toString()); }
      catch (Exception error) { promise.reject("webdav_backup", error.getMessage()); }
    });
  }

  @ReactMethod public void saveConfig(String raw, Promise promise) {
    executor.execute(() -> {
      try {
        JSONObject config = normalizeConfig(new JSONObject(raw));
        prefs().edit().putString(KEY_CONFIG, config.toString()).apply();
        promise.resolve(config.toString());
      } catch (Exception error) { promise.reject("webdav_backup", error.getMessage()); }
    });
  }

  private String buildUrl(JSONObject config, String key) throws Exception {
    StringBuilder url = new StringBuilder(config.getString("endpoint"));
    for (String part : key.split("/")) {
      if (part.isEmpty()) continue;
      url.append('/').append(URLEncoder.encode(part, "UTF-8").replace("+", "%20"));
    }
    return url.toString();
  }

  private String auth(JSONObject config) throws Exception {
    return Credentials.basic(config.getString("username"), config.getString("password"), StandardCharsets.UTF_8);
  }

  private String directoryKey(JSONObject config) throws Exception {
    return config.getString("directory");
  }

  private Response call(JSONObject config, String method, String key, RequestBody body) throws Exception {
    Request request = new Request.Builder()
        .url(buildUrl(config, key))
        .header("Authorization", auth(config))
        .method(method, body)
        .build();
    Response response = client.newCall(request).execute();
    if (!response.isSuccessful()) {
      int code = response.code();
      response.close();
      if (code == 401 || code == 403) throw new IllegalStateException("账号或应用密码错误，或无权限访问 (HTTP " + code + ")");
      if (code == 404) throw new IllegalStateException("远端目录不存在 (HTTP 404)");
      throw new IllegalStateException("WebDAV " + method + " 失败 (HTTP " + code + ")");
    }
    return response;
  }

  private void ensureDirectory(JSONObject config) throws Exception {
    String[] parts = directoryKey(config).split("/");
    String path = "";
    for (String part : parts) {
      if (part.isEmpty()) continue;
      path += (path.isEmpty() ? "" : "/") + part;
      Request request = new Request.Builder()
          .url(buildUrl(config, path))
          .header("Authorization", auth(config))
          .method("MKCOL", RequestBody.create(null, new byte[0]))
          .build();
      try (Response response = client.newCall(request).execute()) {
        int code = response.code();
        if (code == 401 || code == 403) throw new IllegalStateException("账号或应用密码错误，或无权限访问 (HTTP " + code + ")");
        if (!response.isSuccessful() && code != 405 && code != 301) {
          throw new IllegalStateException("创建远端备份目录失败 (HTTP " + code + ")");
        }
      }
    }
  }

  private static class Snapshot {
    String name;
    long size;
    long lastModified;
  }

  private List<Snapshot> listEntries(JSONObject config) throws Exception {
    String directory = directoryKey(config);
    Request request = new Request.Builder()
        .url(buildUrl(config, directory))
        .header("Authorization", auth(config))
        .header("Depth", "1")
        .method("PROPFIND", RequestBody.create(null, new byte[0]))
        .build();
    List<Snapshot> result = new ArrayList<>();
    try (Response response = client.newCall(request).execute()) {
      if (response.code() == 404) return result;
      if (response.code() == 401 || response.code() == 403) {
        throw new IllegalStateException("账号或应用密码错误，或无权限访问 (HTTP " + response.code() + ")");
      }
      if (!response.isSuccessful() || response.body() == null) {
        throw new IllegalStateException("读取远端备份目录失败 (HTTP " + response.code() + ")");
      }
      XmlPullParser parser = Xml.newPullParser();
      parser.setFeature(XmlPullParser.FEATURE_PROCESS_NAMESPACES, true);
      parser.setInput(response.body().byteStream(), "UTF-8");
      String href = null;
      long size = 0;
      long modified = 0;
      int event;
      while ((event = parser.next()) != XmlPullParser.END_DOCUMENT) {
        if (event == XmlPullParser.DOCDECL) throw new IllegalStateException("WebDAV 返回了不受支持的 XML 文档");
        if (event == XmlPullParser.START_TAG) {
          String name = parser.getName();
          if ("response".equals(name)) {
            href = null; size = 0; modified = 0;
          } else if ("href".equals(name)) {
            href = parser.nextText().trim();
          } else if ("getcontentlength".equals(name)) {
            try { size = Long.parseLong(parser.nextText().trim()); } catch (Exception ignored) { size = 0; }
          } else if ("getlastmodified".equals(name)) {
            String text = parser.nextText().trim();
            try {
              SimpleDateFormat format = new SimpleDateFormat("EEE, dd MMM yyyy HH:mm:ss zzz", Locale.US);
              modified = format.parse(text).getTime();
            } catch (Exception ignored) { modified = 0; }
          }
        } else if (event == XmlPullParser.END_TAG && "response".equals(parser.getName())) {
          if (href == null || href.isEmpty()) continue;
          String rawPath;
          try {
            URI uri = new URI(href);
            rawPath = uri.getRawPath();
          } catch (Exception error) {
            rawPath = href;
          }
          if (rawPath == null) continue;
          if (rawPath.endsWith("/")) continue;
          String fileName;
          try {
            String rawName = rawPath.substring(rawPath.lastIndexOf('/') + 1);
            fileName = URLDecoder.decode(rawName, "UTF-8");
          } catch (Exception error) {
            continue;
          }
          if (!fileName.toLowerCase(Locale.ROOT).endsWith(".zip") || fileName.startsWith(".")) continue;
          Snapshot snapshot = new Snapshot();
          snapshot.name = fileName;
          snapshot.size = size;
          snapshot.lastModified = modified;
          result.add(snapshot);
        }
      }
    }
    Collections.sort(result, new Comparator<Snapshot>() {
      @Override public int compare(Snapshot a, Snapshot b) {
        if (a.lastModified != b.lastModified) return Long.compare(b.lastModified, a.lastModified);
        return b.name.compareTo(a.name);
      }
    });
    return result;
  }

  private void validateFileName(String name) {
    if (name == null || !name.matches("[A-Za-z0-9._-]{1,140}") || !name.toLowerCase(Locale.ROOT).endsWith(".zip")
        || name.contains("..")) {
      throw new IllegalArgumentException("备份文件名无效");
    }
  }

  @ReactMethod public void testConnection(String rawConfig, Promise promise) {
    executor.execute(() -> {
      try {
        JSONObject config = resolveConfig(rawConfig);
        ensureDirectory(config);
        List<Snapshot> items = listEntries(config);
        JSONObject result = new JSONObject()
            .put("ok", true)
            .put("directory", directoryKey(config))
            .put("count", items.size())
            .put("message", "连接成功，远端目录现有 " + items.size() + " 份备份");
        promise.resolve(result.toString());
      } catch (Exception error) {
        promise.reject("webdav_backup", error.getMessage() == null ? "连接失败" : error.getMessage());
      }
    });
  }

  @ReactMethod public void listSnapshots(String rawConfig, Promise promise) {
    executor.execute(() -> {
      try {
        JSONObject config = resolveConfig(rawConfig);
        List<Snapshot> items = listEntries(config);
        JSONArray array = new JSONArray();
        for (Snapshot item : items) {
          array.put(new JSONObject()
              .put("name", item.name)
              .put("size", item.size)
              .put("lastModified", item.lastModified));
        }
        promise.resolve(array.toString());
      } catch (Exception error) {
        promise.reject("webdav_backup", error.getMessage() == null ? "读取备份列表失败" : error.getMessage());
      }
    });
  }

  @ReactMethod public void uploadSnapshot(String rawConfig, String fileName, String base64, Promise promise) {
    executor.execute(() -> {
      try {
        JSONObject config = resolveConfig(rawConfig);
        validateFileName(fileName);
        byte[] bytes = Base64.decode(base64, Base64.NO_WRAP);
        if (bytes.length == 0) throw new IllegalArgumentException("备份内容为空");
        if (bytes.length > MAX_UPLOAD) throw new IllegalArgumentException("备份文件超过 64 MB");
        ensureDirectory(config);
        String key = directoryKey(config) + "/" + fileName;
        try (Response ignored = call(config, "PUT", key,
            RequestBody.create(MediaType.parse("application/zip"), bytes))) {
          // 上传成功
        }
        int removed = 0;
        int maxSnapshots = config.optInt("maxSnapshots", 0);
        if (maxSnapshots > 0) {
          List<Snapshot> items = listEntries(config);
          for (int i = maxSnapshots; i < items.size(); i++) {
            try {
              Request delete = new Request.Builder()
                  .url(buildUrl(config, directoryKey(config) + "/" + items.get(i).name))
                  .header("Authorization", auth(config))
                  .delete()
                  .build();
              try (Response response = client.newCall(delete).execute()) {
                if (response.isSuccessful()) removed++;
              }
            } catch (Exception ignored) {
              // 清理旧快照失败不影响本次上传结果
            }
          }
        }
        promise.resolve(new JSONObject().put("uploaded", fileName).put("removed", removed).toString());
      } catch (Exception error) {
        promise.reject("webdav_backup", error.getMessage() == null ? "上传备份失败" : error.getMessage());
      }
    });
  }

  @ReactMethod public void downloadSnapshot(String rawConfig, String fileName, Promise promise) {
    executor.execute(() -> {
      InputStream input = null;
      try {
        JSONObject config = resolveConfig(rawConfig);
        validateFileName(fileName);
        String key = directoryKey(config) + "/" + fileName;
        try (Response response = call(config, "GET", key, null)) {
          if (response.body() == null) throw new IllegalStateException("远端备份为空");
          input = response.body().byteStream();
          ByteArrayOutputStream output = new ByteArrayOutputStream();
          byte[] buffer = new byte[16384];
          long total = 0;
          int read;
          while ((read = input.read(buffer)) != -1) {
            total += read;
            if (total > MAX_DOWNLOAD) throw new IllegalStateException("备份文件超过 64 MB，已停止下载");
            output.write(buffer, 0, read);
          }
          promise.resolve(Base64.encodeToString(output.toByteArray(), Base64.NO_WRAP));
        }
      } catch (Exception error) {
        promise.reject("webdav_backup", error.getMessage() == null ? "下载备份失败" : error.getMessage());
      } finally {
        if (input != null) try { input.close(); } catch (Exception ignored) {}
      }
    });
  }

  @ReactMethod public void deleteSnapshot(String rawConfig, String fileName, Promise promise) {
    executor.execute(() -> {
      try {
        JSONObject config = resolveConfig(rawConfig);
        validateFileName(fileName);
        Request request = new Request.Builder()
            .url(buildUrl(config, directoryKey(config) + "/" + fileName))
            .header("Authorization", auth(config))
            .delete()
            .build();
        try (Response response = client.newCall(request).execute()) {
          if (!response.isSuccessful() && response.code() != 404) {
            throw new IllegalStateException("删除备份失败 (HTTP " + response.code() + ")");
          }
        }
        promise.resolve(null);
      } catch (Exception error) {
        promise.reject("webdav_backup", error.getMessage() == null ? "删除备份失败" : error.getMessage());
      }
    });
  }
}