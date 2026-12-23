package cn.toside.music.mobile.utils;

import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.AtomicFile;
import android.util.Base64;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import java.io.File;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;
import java.net.URI;
import java.net.URL;
import java.security.KeyStore;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;
import org.json.JSONObject;

/** 官方账号在本机加密保存；仅用户明确选择的配置备份可以携带音乐账号凭证。 */
public class MusicCredentialModule extends ReactContextBaseJavaModule {
  private static final String ALIAS = "qmusic.qq.daily.v1";
  private final AtomicFile storage;
  private static final String KUGOU_ALIAS = "qmusic.kugou.account.v1";
  private final AtomicFile kugouStorage;
  private static final String QQ_ACCOUNT_ALIAS = "qmusic.qq.account.v1";
  private final AtomicFile qqAccountStorage;
  private static final String BILIBILI_ALIAS = "qmusic.bilibili.account.v1";
  private final AtomicFile bilibiliStorage;
  private static final String QISHUI_ALIAS = "qmusic.qishui.account.v1";
  private final AtomicFile qishuiStorage;

  MusicCredentialModule(ReactApplicationContext context) {
    super(context);
    storage = new AtomicFile(new File(context.getNoBackupFilesDir(), "qq-daily.enc"));
    kugouStorage = new AtomicFile(new File(context.getNoBackupFilesDir(), "kugou-account.enc"));
    qqAccountStorage = new AtomicFile(new File(context.getNoBackupFilesDir(), "qq-account.enc"));
    bilibiliStorage = new AtomicFile(new File(context.getNoBackupFilesDir(), "bilibili-account.enc"));
    qishuiStorage = new AtomicFile(new File(context.getNoBackupFilesDir(), "qishui-account.enc"));
  }

  @Override public String getName() { return "MusicCredentialModule"; }

  @ReactMethod public void restoreNeteaseCookies(String raw, Promise promise) {
    try {
      if (raw.length() > 16384) throw new IllegalArgumentException();
      JSONObject cookies = new JSONObject(raw);
      if (cookies.optString("MUSIC_U").isEmpty()) throw new IllegalArgumentException();
      for (java.util.Iterator<String> keys = cookies.keys(); keys.hasNext();) {
        String name = keys.next();
        if ((!name.equals("MUSIC_U") && !name.equals("__csrf")) || !cookies.getString(name).matches("[!-:<-~]*")) throw new IllegalArgumentException();
      }
      getReactApplicationContext().runOnUiQueueThread(() -> {
        try {
          android.webkit.CookieManager manager = android.webkit.CookieManager.getInstance();
          String[] domains = {"", "; Domain=music.163.com", "; Domain=163.com"};
          java.util.concurrent.atomic.AtomicInteger pending = new java.util.concurrent.atomic.AtomicInteger(6);
          java.util.concurrent.atomic.AtomicBoolean failed = new java.util.concurrent.atomic.AtomicBoolean(false);
          // 覆盖官网可能写入的域 Cookie，避免旧账号同名凭证继续被读取。
          for (String domain : domains) for (String name : new String[]{"MUSIC_U", "__csrf"}) {
            String value = cookies.optString(name);
            manager.setCookie("https://music.163.com/", name + "=" + value + domain + "; Path=/; Secure; HttpOnly; Max-Age=" + (value.isEmpty() ? "0" : "2592000"), success -> {
              if (!success) failed.set(true);
              if (pending.decrementAndGet() == 0) {
                manager.flush();
                if (failed.get()) promise.reject("credential_storage", "网易云登录状态保存失败");
                else promise.resolve(null);
              }
            });
          }
        } catch (Exception error) { promise.reject("credential_storage", "网易云登录状态保存失败"); }
      });
    } catch (Exception error) { promise.reject("credential_storage", "网易云登录状态格式无效"); }
  }

  @ReactMethod public synchronized void getQQAccount(Promise promise) {
    try { JSONObject data = readProtected(qqAccountStorage, QQ_ACCOUNT_ALIAS); promise.resolve(data == null ? null : data.toString()); }
    catch (Exception error) { promise.reject("credential_storage", "Unable to read protected account credentials"); }
  }
  @ReactMethod public synchronized void setQQAccount(String value, Promise promise) {
    try {
      if (value.length() > 16384) throw new IllegalArgumentException();
      JSONObject data = new JSONObject(value);
      if (!data.getString("qqmusic_uin").matches("[1-9][0-9]*") || data.getString("qqmusic_key").isEmpty()) throw new IllegalArgumentException();
      writeProtected(qqAccountStorage, QQ_ACCOUNT_ALIAS, data);
      promise.resolve(null);
    } catch (Exception error) { promise.reject("credential_storage", "Unable to save protected account credentials"); }
  }
  @ReactMethod public synchronized void clearQQAccount(Promise promise) {
    qqAccountStorage.delete();
    if (qqAccountStorage.getBaseFile().exists()) promise.reject("credential_storage", "Unable to clear account credentials");
    else promise.resolve(null);
  }

  private SecretKey key(String alias) throws Exception {
    KeyStore store = KeyStore.getInstance("AndroidKeyStore");
    store.load(null);
    if (store.containsAlias(alias)) return (SecretKey) store.getKey(alias, null);
    KeyGenerator generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
    generator.init(new KeyGenParameterSpec.Builder(alias, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
      .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());
    return generator.generateKey();
  }

  private JSONObject readProtected(AtomicFile file, String alias) throws Exception {
    if (!file.getBaseFile().exists()) return null;
    JSONObject envelope = new JSONObject(new String(file.readFully(), StandardCharsets.UTF_8));
    Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
    cipher.init(Cipher.DECRYPT_MODE, key(alias), new GCMParameterSpec(128, Base64.decode(envelope.getString("iv"), Base64.NO_WRAP)));
    cipher.updateAAD(alias.getBytes(StandardCharsets.UTF_8));
    return new JSONObject(new String(cipher.doFinal(Base64.decode(envelope.getString("data"), Base64.NO_WRAP)), StandardCharsets.UTF_8));
  }

  private void writeProtected(AtomicFile file, String alias, JSONObject data) throws Exception {
    Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
    cipher.init(Cipher.ENCRYPT_MODE, key(alias));
    cipher.updateAAD(alias.getBytes(StandardCharsets.UTF_8));
    byte[] encrypted = cipher.doFinal(data.toString().getBytes(StandardCharsets.UTF_8));
    JSONObject envelope = new JSONObject().put("iv", Base64.encodeToString(cipher.getIV(), Base64.NO_WRAP))
      .put("data", Base64.encodeToString(encrypted, Base64.NO_WRAP));
    FileOutputStream stream = null;
    try {
      stream = file.startWrite();
      stream.write(envelope.toString().getBytes(StandardCharsets.UTF_8));
      file.finishWrite(stream);
    } catch (Exception error) {
      if (stream != null) file.failWrite(stream);
      throw error;
    }
  }

  @ReactMethod public synchronized void getQQDailyKey(String owner, Promise promise) {
    try {
      JSONObject data = readProtected(storage, ALIAS);
      promise.resolve(data != null && owner.equals(data.getString("owner")) ? data.getString("key") : null);
    } catch (Exception error) {
      // 不把加密内容或凭证带进异常日志。
      promise.reject("credential_storage", "Unable to read protected recommendation credentials");
    }
  }

  @ReactMethod public synchronized void setQQDailyKey(String owner, String value, Promise promise) {
    try {
      if (!owner.matches("[0-9]+") || !value.matches("qmk-[A-Za-z0-9_-]{12,1024}")) throw new IllegalArgumentException();
      JSONObject data = new JSONObject().put("owner", owner).put("key", value);
      writeProtected(storage, ALIAS, data);
      promise.resolve(null);
    } catch (Exception error) {
      promise.reject("credential_storage", "Unable to save protected recommendation credentials");
    }
  }

  @ReactMethod public synchronized void clearQQDailyKey(Promise promise) {
    storage.delete();
    if (storage.getBaseFile().exists()) promise.reject("credential_storage", "Unable to clear recommendation credentials");
    else promise.resolve(null);
  }

  @ReactMethod public synchronized void getKugouSession(Promise promise) {
    try {
      JSONObject data = readProtected(kugouStorage, KUGOU_ALIAS);
      promise.resolve(data == null ? null : data.toString());
    } catch (Exception error) {
      promise.reject("credential_storage", "Unable to read protected account credentials");
    }
  }

  @ReactMethod public synchronized void setKugouSession(String value, Promise promise) {
    try {
      if (value.length() > 16384) throw new IllegalArgumentException();
      JSONObject data = new JSONObject(value);
      if (!data.getString("userId").matches("[1-9][0-9]*") || data.getString("token").isEmpty()
        || data.getString("token").length() > 4096 || !data.getString("mid").matches("[a-fA-F0-9]{32}")) throw new IllegalArgumentException();
      writeProtected(kugouStorage, KUGOU_ALIAS, data);
      promise.resolve(null);
    } catch (Exception error) {
      promise.reject("credential_storage", "Unable to save protected account credentials");
    }
  }

  @ReactMethod public synchronized void clearKugouSession(Promise promise) {
    kugouStorage.delete();
    if (kugouStorage.getBaseFile().exists()) promise.reject("credential_storage", "Unable to clear account credentials");
    else promise.resolve(null);
  }

  @ReactMethod public synchronized void getBilibiliSession(Promise promise) {
    try {
      JSONObject data = readProtected(bilibiliStorage, BILIBILI_ALIAS);
      promise.resolve(data == null ? null : data.toString());
    } catch (Exception error) {
      promise.reject("credential_storage", "Unable to read protected account credentials");
    }
  }

  @ReactMethod public synchronized void setBilibiliSession(String value, Promise promise) {
    try {
      if (value == null || value.length() > 16384) throw new IllegalArgumentException();
      JSONObject data = new JSONObject(value);
      String cookie = data.optString("cookie", "");
      if (cookie.isEmpty() || !cookie.contains("SESSDATA=")) throw new IllegalArgumentException();
      writeProtected(bilibiliStorage, BILIBILI_ALIAS, data);
      promise.resolve(null);
    } catch (Exception error) {
      promise.reject("credential_storage", "Unable to save protected account credentials");
    }
  }

  @ReactMethod public synchronized void clearBilibiliSession(Promise promise) {
    bilibiliStorage.delete();
    if (bilibiliStorage.getBaseFile().exists()) promise.reject("credential_storage", "Unable to clear account credentials");
    else promise.resolve(null);
  }

  private static boolean isQishuiHost(String host) {
    if (host == null) return false;
    String lower = host.toLowerCase(java.util.Locale.ROOT);
    return lower.equals("qishui.com") || lower.endsWith(".qishui.com")
      || lower.equals("douyin.com") || lower.endsWith(".douyin.com");
  }

  /**
   * 汽水扫码确认后，登录态通常只落在 redirect_url 这一跳的 Set-Cookie 里。
   * RN 的 fetch 会自动跟随重定向并丢掉中间响应头，因此这里用不跟随重定向的
   * OkHttp 请求把每一跳的 Cookie 收集起来返回给 JS。
   */
  @ReactMethod public void fetchQishuiRedirect(String url, String cookie, Promise promise) {
    new Thread(() -> {
      try {
        if (url == null || url.length() > 4096 || !url.startsWith("https://")) throw new IllegalArgumentException();
        Map<String, String> jar = new LinkedHashMap<>();
        if (cookie != null) for (String part : cookie.split(";")) {
          int eq = part.indexOf('=');
          if (eq > 0) jar.put(part.substring(0, eq).trim(), part.substring(eq + 1).trim());
        }
        OkHttpClient client = new OkHttpClient.Builder()
          .followRedirects(false).followSslRedirects(false)
          .connectTimeout(8, TimeUnit.SECONDS).readTimeout(15, TimeUnit.SECONDS).callTimeout(20, TimeUnit.SECONDS).build();
        String current = url;
        for (int hop = 0; hop < 5 && current != null; hop++) {
          URI uri;
          try { uri = URI.create(current); } catch (Exception error) { break; }
          if (!"https".equalsIgnoreCase(uri.getScheme()) || !isQishuiHost(uri.getHost())) break;
          StringBuilder header = new StringBuilder();
          for (Map.Entry<String, String> item : jar.entrySet()) {
            if (!item.getValue().isEmpty()) {
              if (header.length() > 0) header.append("; ");
              header.append(item.getKey()).append('=').append(item.getValue());
            }
          }
          Request.Builder builder = new Request.Builder().url(current)
            .header("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36")
            .header("Accept", "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8")
            .header("Referer", "https://www.qishui.com/");
          if (header.length() > 0) builder.header("Cookie", header.toString());
          try (Response response = client.newCall(builder.build()).execute()) {
            List<String> setCookies = response.headers("Set-Cookie");
            for (String raw : setCookies) {
              int semi = raw.indexOf(';');
              String first = semi >= 0 ? raw.substring(0, semi) : raw;
              int eq = first.indexOf('=');
              if (eq > 0) {
                String name = first.substring(0, eq).trim();
                String value = first.substring(eq + 1).trim();
                if (!name.isEmpty()) jar.put(name, value);
              }
            }
            String location = response.header("Location");
            if (response.isRedirect() && location != null && !location.trim().isEmpty()) {
              current = new URL(new URL(current), location.trim()).toString();
            } else {
              current = null;
            }
          }
        }
        JSONObject cookies = new JSONObject();
        for (Map.Entry<String, String> item : jar.entrySet()) cookies.put(item.getKey(), item.getValue());
        promise.resolve(new JSONObject().put("cookies", cookies).toString());
      } catch (Exception error) {
        promise.reject("network", "Unable to collect Qishui login cookies");
      }
    }, "qmusic-qishui-redirect").start();
  }

  @ReactMethod public synchronized void getQishuiSession(Promise promise) {
    try {
      JSONObject data = readProtected(qishuiStorage, QISHUI_ALIAS);
      promise.resolve(data == null ? null : data.toString());
    } catch (Exception error) {
      promise.reject("credential_storage", "Unable to read protected account credentials");
    }
  }

  @ReactMethod public synchronized void setQishuiSession(String value, Promise promise) {
    try {
      if (value == null || value.length() > 16384) throw new IllegalArgumentException();
      JSONObject data = new JSONObject(value);
      String cookie = data.optString("cookie", "");
      if (cookie.isEmpty() || cookie.length() > 12000) throw new IllegalArgumentException();
      boolean hasSession = false;
      for (String part : cookie.split(";")) {
        String pair = part.trim();
        int eq = pair.indexOf('=');
        if (eq <= 0) continue;
        String name = pair.substring(0, eq).trim();
        String token = pair.substring(eq + 1).trim();
        if (!token.isEmpty() && (name.equals("sessionid") || name.equals("sessionid_ss") || name.equals("sid_tt") || name.equals("sid_guard"))) {
          hasSession = true;
          break;
        }
      }
      if (!hasSession) throw new IllegalArgumentException();
      writeProtected(qishuiStorage, QISHUI_ALIAS, data);
      promise.resolve(null);
    } catch (Exception error) {
      promise.reject("credential_storage", "Unable to save protected account credentials");
    }
  }

  @ReactMethod public synchronized void clearQishuiSession(Promise promise) {
    qishuiStorage.delete();
    if (qishuiStorage.getBaseFile().exists()) promise.reject("credential_storage", "Unable to clear account credentials");
    else promise.resolve(null);
  }
}
