package cn.toside.music.mobile.utils;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.content.FileProvider;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import okhttp3.Call;
import okhttp3.Callback;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;
import okhttp3.ResponseBody;

/** 应用内下载并安装更新包，下载进度通过 appUpdateProgress 事件回传 JS。 */
public class AppUpdateModule extends ReactContextBaseJavaModule {
  private final ReactApplicationContext reactContext;
  private final OkHttpClient client = new OkHttpClient.Builder()
      .connectTimeout(20, TimeUnit.SECONDS)
      .readTimeout(120, TimeUnit.SECONDS)
      .writeTimeout(30, TimeUnit.SECONDS)
      .followRedirects(true)
      .followSslRedirects(true)
      .build();
  private Call activeCall;
  private volatile boolean cancelled;

  AppUpdateModule(ReactApplicationContext reactContext) {
    super(reactContext);
    this.reactContext = reactContext;
  }

  @Override public String getName() {
    return "AppUpdateModule";
  }

  @Override public Map<String, Object> getConstants() {
    Map<String, Object> constants = new HashMap<>();
    constants.put("fileProviderAuthority", reactContext.getPackageName() + ".provider");
    return constants;
  }

  private void emitProgress(String fileName, long downloaded, long total, boolean done, String error) {
    WritableMap map = Arguments.createMap();
    map.putString("fileName", fileName);
    map.putDouble("downloaded", (double) downloaded);
    map.putDouble("total", (double) total);
    map.putDouble("percent", total > 0 ? Math.min(1, (double) downloaded / (double) total) : 0);
    map.putBoolean("done", done);
    if (error != null) map.putString("error", error);
    reactContext.runOnUiQueueThread(() -> {
      try {
        reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
            .emit("appUpdateProgress", map);
      } catch (RuntimeException ignored) {
        // JS 实例退出或重载时不再发送进度。
      }
    });
  }

  @ReactMethod public void downloadApk(final String url, final String fileName, final double expectedSize, final Promise promise) {
    if (url == null || !(url.startsWith("https://") || url.startsWith("http://"))) {
      promise.reject("invalid_url", "更新地址无效");
      return;
    }
    if (activeCall != null) {
      cancelled = true;
      activeCall.cancel();
      activeCall = null;
    }
    final File dir = new File(reactContext.getCacheDir(), "updates");
    if (!dir.exists() && !dir.mkdirs()) {
      promise.reject("download_failed", "无法创建更新缓存目录");
      return;
    }
    String cleanName = fileName == null ? "Q-music-update.apk" : fileName.replaceAll("[^A-Za-z0-9._-]", "_");
    if (!cleanName.endsWith(".apk")) cleanName += ".apk";
    final String safeName = cleanName;
    final File target = new File(dir, safeName);
    final File part = new File(dir, safeName + ".part");
    if (part.exists()) part.delete();
    cancelled = false;
    Request request = new Request.Builder()
        .url(url)
        .header("User-Agent", "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36")
        .header("Accept", "application/octet-stream,application/vnd.android.package-archive,*/*")
        .build();
    final Call call = client.newCall(request);
    activeCall = call;
    call.enqueue(new Callback() {
      @Override public void onFailure(Call ignored, IOException error) {
        if (activeCall == call) activeCall = null;
        part.delete();
        String message = cancelled || call.isCanceled() ? "下载已取消" : "下载失败：" + (error.getMessage() == null ? "网络错误" : error.getMessage());
        emitProgress(safeName, 0, 0, false, message);
        promise.reject(cancelled ? "cancelled" : "download_failed", message);
      }

      @Override public void onResponse(Call ignored, Response response) {
        long downloaded = 0;
        long total = 0;
        try (Response stream = response) {
          if (!stream.isSuccessful()) {
            if (activeCall == call) activeCall = null;
            part.delete();
            String message = "HTTP " + stream.code();
            emitProgress(safeName, 0, 0, false, message);
            promise.reject("http_error", message);
            return;
          }
          ResponseBody body = stream.body();
          if (body == null) {
            if (activeCall == call) activeCall = null;
            part.delete();
            promise.reject("download_failed", "更新包内容为空");
            return;
          }
          total = body.contentLength();
          if (total <= 0 && expectedSize > 0) total = (long) expectedSize;
          emitProgress(safeName, 0, total, false, null);
          try (InputStream input = body.byteStream(); FileOutputStream output = new FileOutputStream(part)) {
            byte[] buffer = new byte[32 * 1024];
            int read;
            long lastEmit = 0;
            while ((read = input.read(buffer)) != -1) {
              if (cancelled || call.isCanceled()) throw new IOException("cancelled");
              output.write(buffer, 0, read);
              downloaded += read;
              long now = System.currentTimeMillis();
              if (now - lastEmit >= 180 || (total > 0 && downloaded >= total)) {
                emitProgress(safeName, downloaded, total, false, null);
                lastEmit = now;
              }
            }
            output.flush();
          }
          if (cancelled || call.isCanceled()) throw new IOException("cancelled");
          if (target.exists()) target.delete();
          if (!part.renameTo(target)) {
            throw new IOException("无法保存更新包");
          }
          if (activeCall == call) activeCall = null;
          emitProgress(safeName, downloaded, total > 0 ? total : downloaded, true, null);
          promise.resolve(target.getAbsolutePath());
        } catch (Exception error) {
          if (activeCall == call) activeCall = null;
          part.delete();
          boolean isCancelled = cancelled || call.isCanceled() || "cancelled".equals(error.getMessage());
          String message = isCancelled ? "下载已取消" : "下载失败：" + (error.getMessage() == null ? "未知错误" : error.getMessage());
          emitProgress(safeName, downloaded, total, false, message);
          promise.reject(isCancelled ? "cancelled" : "download_failed", message);
        }
      }
    });
  }

  @ReactMethod public void cancelDownload(Promise promise) {
    cancelled = true;
    if (activeCall != null) {
      activeCall.cancel();
      activeCall = null;
    }
    promise.resolve(true);
  }

  @ReactMethod public void installApk(String filePath, Promise promise) {
    File file = new File(filePath);
    if (!file.exists()) {
      promise.reject("missing_file", "更新包不存在，请重新下载");
      return;
    }
    Context context = getReactApplicationContext();
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
        && !context.getPackageManager().canRequestPackageInstalls()) {
      try {
        Intent settingsIntent = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
            Uri.parse("package:" + context.getPackageName()));
        settingsIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        context.startActivity(settingsIntent);
      } catch (RuntimeException ignored) {}
      promise.reject("install_permission", "请允许本应用安装未知应用，返回后点击“安装”");
      return;
    }
    try {
      Uri contentUri = FileProvider.getUriForFile(context, context.getPackageName() + ".provider", file);
      Intent intent = new Intent(Intent.ACTION_VIEW);
      intent.setDataAndType(contentUri, "application/vnd.android.package-archive");
      intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
      context.startActivity(intent);
      promise.resolve(null);
    } catch (Exception error) {
      promise.reject("install_failed", "无法调起系统安装：" + (error.getMessage() == null ? "未知错误" : error.getMessage()));
    }
  }
}