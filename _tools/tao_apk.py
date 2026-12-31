# -*- coding: utf-8 -*-
"""Goi _tools/goc_chup_dt.html thanh app Android: python _tools/tao_apk.py -> ket qua/app/goc_chup.apk
Bo cong cu o _tools/_android (jdk, bt = build-tools, pf = platform; khong luu git).
KHOA KY o _tools/_android/khoa: MAT la ban moi khong cai de len ban cu duoc (phai go app, mat bo tri da luu)."""
import os, sys, glob, shutil, subprocess, secrets, zipfile, time
T = os.path.dirname(os.path.abspath(__file__)); GOC = os.path.dirname(T); A = os.path.join(T, "_android")
CK = "--cong_khai" in sys.argv      # ban dang cong khai: khong kem anh dang mau (anh cua nguoi khac)
mot = lambda p: (glob.glob(os.path.join(A, p)) or sys.exit("Thieu " + p))[0]
JDK = mot("jdk/*/bin"); BT = mot("bt/*"); JAR = mot("pf/*/android.jar")
java, javac, keytool = [os.path.join(JDK, x + ".exe") for x in ("java", "javac", "keytool")]
W = os.path.join(A, "dung"); RA = os.path.join(GOC, "ket qua", "app"); KHOA = os.path.join(A, "khoa"); POSE = os.path.join(GOC, "_work", "pose", "app")

def chay(*c, **k):
    r = subprocess.run(c, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace", **k)
    if r.returncode: sys.exit("LOI %s\n%s" % (os.path.basename(c[0]), r.stdout[-3000:]))
    return r.stdout

def ghi(p, s):
    p = os.path.join(W, p); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8", newline="\n").write(s)

MANIFEST = """<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="local.gocchup.mohinh">
<uses-permission android:name="android.permission.CAMERA"/><uses-permission android:name="android.permission.INTERNET"/><uses-feature android:name="android.hardware.camera" android:required="false"/>
<queries><intent><action android:name="android.media.action.IMAGE_CAPTURE"/></intent></queries>
<application android:label="Góc chụp" android:icon="@mipmap/icon" android:theme="@style/App" android:allowBackup="true" android:usesCleartextTraffic="true">
<activity android:name=".Man" android:exported="true" android:launchMode="singleTask" android:screenOrientation="portrait" android:configChanges="orientation|screenSize|smallestScreenSize|screenLayout|keyboardHidden|uiMode|density|fontScale">
<intent-filter><action android:name="android.intent.action.MAIN"/><category android:name="android.intent.category.LAUNCHER"/></intent-filter>
<intent-filter><action android:name="android.intent.action.VIEW"/><category android:name="android.intent.category.DEFAULT"/><category android:name="android.intent.category.BROWSABLE"/><data android:scheme="gocchup" android:host="ghep"/></intent-filter>
</activity></application></manifest>"""
STYLE = """<?xml version="1.0" encoding="utf-8"?><resources><color name="nen">#17171a</color>
<style name="App" parent="@android:style/Theme.Material.NoActionBar"><item name="android:windowBackground">@color/nen</item><item name="android:statusBarColor">@color/nen</item><item name="android:navigationBarColor">@color/nen</item></style></resources>"""
ICON = """<?xml version="1.0" encoding="utf-8"?><adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/nen"/><foreground android:drawable="@mipmap/hinh"/></adaptive-icon>"""
JAVA = r"""package local.gocchup.mohinh;
import android.app.Activity; import android.app.DownloadManager; import android.content.*; import android.net.Uri; import android.os.Bundle; import android.provider.MediaStore;
import android.webkit.*; import android.widget.Toast; import android.Manifest; import android.content.pm.PackageManager; import android.os.Environment; import android.util.Base64; import android.view.*; import java.io.OutputStream;
public class Man extends Activity {
  private WebView w; private ValueCallback<Uri[]> cho; private Uri anh; private PermissionRequest xin; private boolean choTep, nhieu; private String loai = "image/*", ghepH, ghepM;
  @Override protected void onCreate(Bundle b) { super.onCreate(b); if (b != null) anh = b.getParcelable("anh"); if (b == null) nhanGhep(getIntent()); mo(); }
  @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); nhanGhep(i); chuyenGhep(); }
  /** ma QR tren may tinh mo gocchup://ghep?h=192.168.x.x:8767&m=123456 : chi nhan dia chi trong nha va ma 6 so */
  private void nhanGhep(Intent i) { Uri u = i == null ? null : i.getData(); if (u == null || !"gocchup".equals(u.getScheme()) || u.isOpaque()) return; String h = u.getQueryParameter("h"), m = u.getQueryParameter("m");
    if (h != null && m != null && m.matches("[0-9]{6}") && trongNha(h)) { ghepH = h; ghepM = m; } }
  private void chuyenGhep() { if (ghepH == null) return; w.evaluateJavascript("(()=>{ if(!window.ghepMay)return 0; ghepMay('" + ghepH + "','" + ghepM + "'); return 1; })()", r -> { if ("1".equals(r)) ghepH = null; }); }
  private static boolean trongNha(String h) { return h != null && h.matches("(192\\.168\\.[0-9]{1,3}\\.[0-9]{1,3}|10\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}|172\\.(1[6-9]|2[0-9]|3[01])\\.[0-9]{1,3}\\.[0-9]{1,3}):[0-9]{2,5}"); }
  private void mo() {
    w = new WebView(this); w.setBackgroundColor(0xff17171a); w.setOverScrollMode(WebView.OVER_SCROLL_NEVER); setContentView(w);
    WebSettings s = w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setTextZoom(100); s.setAllowContentAccess(true);
    w.addJavascriptInterface(new Cau(), "MayAn"); s.setMediaPlaybackRequiresUserGesture(false);
    w.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return true; }
      @Override public void onPageFinished(WebView v, String u) { chuyenGhep(); }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
        v.destroy(); if (v == w) { traLoi(null); Toast.makeText(Man.this, "Trang vừa bị dừng, đang mở lại", Toast.LENGTH_LONG).show(); mo(); } return true; }
    });
    w.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> c, FileChooserParams p) {
        traLoi(null); cho = c; nhieu = p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE; loai = "image/*"; for (String x : p.getAcceptTypes()) if (x.startsWith("video")) loai = "*/*";
        if (!nhieu && !coCam()) { choTep = true; requestPermissions(new String[]{Manifest.permission.CAMERA}, 2); } else moTep();
        return true; }
      @Override public void onPermissionRequest(PermissionRequest r) { runOnUiThread(() -> {
        boolean cam = false; for (String x : r.getResources()) if (x.equals(PermissionRequest.RESOURCE_VIDEO_CAPTURE)) cam = true;
        if (!cam || !String.valueOf(r.getOrigin()).startsWith("file:")) { r.deny(); return; }
        if (coCam()) r.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE}); else { if (xin != null) xin.deny(); xin = r; requestPermissions(new String[]{Manifest.permission.CAMERA}, 3); } }); }
    });
    w.loadUrl("file:///android_asset/index.html");
  }
  private boolean coCam() { return checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED; }
  @Override public void onRequestPermissionsResult(int ma, String[] q, int[] kq) {
    if (ma == 2 && choTep) { choTep = false; moTep(); }
    if (ma == 3 && xin != null) { if (coCam()) xin.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE}); else xin.deny(); xin = null; } }
  private void moTep() {
        Intent chon = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(loai); if (nhieu) chon.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true); if (loai.equals("*/*")) chon.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"image/*", "video/*"});
        Intent hop = Intent.createChooser(chon, nhieu ? "Chọn ảnh, clip" : "Chụp hoặc chọn ảnh");
        if (!nhieu && coCam()) try { ContentValues t = new ContentValues(); t.put(MediaStore.Images.Media.DISPLAY_NAME, "goc_chup_" + System.currentTimeMillis() + ".jpg"); t.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg");
          anh = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, t);
          Intent chup = new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, anh).addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
          chup.setClipData(ClipData.newRawUri("", anh)); hop.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[]{chup});
        } catch (Exception e) { anh = null; }
        try { startActivityForResult(hop, 1); } catch (ActivityNotFoundException e) { boAnh(); traLoi(null); }
  }
  /** Cau noi cho trang trong app: luu anh vao thu vien, tang sang man hinh, an thanh he thong. */
  private class Cau {
    @JavascriptInterface public boolean luuAnh(String b64, String ten) {
      Uri u = null; try { ContentValues t = new ContentValues(); t.put(MediaStore.Images.Media.DISPLAY_NAME, ten); t.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg"); t.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/GocChup");
        u = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, t); try (OutputStream o = getContentResolver().openOutputStream(u)) { o.write(Base64.decode(b64, Base64.DEFAULT)); } return true;
      } catch (Exception e) { if (u != null) try { getContentResolver().delete(u, null, null); } catch (Exception x) { } return false; } }
    @JavascriptInterface public boolean taiVe(String url, String ten) { Uri u = Uri.parse(url); if (!"http".equals(u.getScheme()) || !trongNha(u.getAuthority())) return false;
      try { ((DownloadManager) getSystemService(DOWNLOAD_SERVICE)).enqueue(new DownloadManager.Request(u).setTitle(ten).setMimeType("video/mp4").setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED).setDestinationInExternalPublicDir(Environment.DIRECTORY_MOVIES, "GocChup/" + ten.replaceAll("[^A-Za-z0-9._-]", "_"))); return true; } catch (Exception e) { return false; } }
    @JavascriptInterface public void sang(boolean bat) { runOnUiThread(() -> { WindowManager.LayoutParams p = getWindow().getAttributes(); p.screenBrightness = bat ? 1f : -1f; getWindow().setAttributes(p);
      if (bat) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); }); }
    @JavascriptInterface public void phim(boolean bat) { phimChup = bat; }
    @JavascriptInterface public void toan(boolean bat) { runOnUiThread(() -> getWindow().getDecorView().setSystemUiVisibility(bat ? View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE : 0)); }
  }
  private volatile boolean phimChup = false;
  @Override public boolean dispatchKeyEvent(KeyEvent e) { int k = e.getKeyCode();      // phim am luong / nut chup Bluetooth = chup, chi luc dang mo Stop motion
    if (phimChup && (k == KeyEvent.KEYCODE_VOLUME_UP || k == KeyEvent.KEYCODE_VOLUME_DOWN || k == KeyEvent.KEYCODE_CAMERA)) { if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() == 0 && w != null) w.evaluateJavascript("window.phimChup&&phimChup()", null); return true; }
    return super.dispatchKeyEvent(e); }
  private void traLoi(Uri[] u) { if (cho != null) { cho.onReceiveValue(u); cho = null; } }
  private void boAnh() { if (anh != null) try { getContentResolver().delete(anh, null, null); } catch (Exception e) { } anh = null; }
  @Override protected void onActivityResult(int ma, int kq, Intent d) {
    if (ma != 1) { super.onActivityResult(ma, kq, d); return; }
    if (kq == RESULT_OK && d != null && nhieu && d.getClipData() != null) { ClipData k = d.getClipData(); Uri[] u = new Uri[k.getItemCount()]; for (int i = 0; i < u.length; i++) u[i] = k.getItemAt(i).getUri(); boAnh(); traLoi(u); }
    else if (kq == RESULT_OK && d != null && d.getData() != null && !d.getData().equals(anh)) { boAnh(); traLoi(new Uri[]{d.getData()}); }
    else if (kq == RESULT_OK && anh != null) { Uri u = anh; anh = null; traLoi(new Uri[]{u}); }
    else { boAnh(); traLoi(null); } }
  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); b.putParcelable("anh", anh); }
  @Override protected void onPause() { super.onPause(); w.onPause(); }
  @Override protected void onResume() { super.onResume(); w.onResume(); }
  @Override public void onBackPressed() {
    w.evaluateJavascript("(()=>{ if(window.luiMan&&luiMan())return 1; if(document.getElementById('kch').classList.contains('toan')){ phongTo(); return 1; } return 0; })()", r -> { if (!"1".equals(r)) moveTaskToBack(true); }); }
}
"""

def icon():
    from PIL import Image, ImageDraw
    n = 432; im = Image.new("RGBA", (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); do = (255, 90, 79, 255); f = 9.0
    P = lambda x, y: (n / 2 + (x - 12) * f, n / 2 + (y - 12) * f); w = 20
    v = [P(3, 8), P(7, 8), P(9, 5), P(15, 5), P(17, 8), P(21, 8), P(21, 19), P(3, 19)]
    d.line(v + v[:2], fill=do, width=w, joint="curve"); a, b = P(12 - 3.9, 13 - 3.9), P(12 + 3.9, 13 + 3.9); d.ellipse(a + b, outline=do, width=w)
    os.makedirs(os.path.join(W, "res/mipmap-xxxhdpi"), exist_ok=True); im.save(os.path.join(W, "res/mipmap-xxxhdpi/hinh.png"))

def main():
    print(chay(sys.executable, os.path.join(T, "tao_ban_dt.py"), env=dict(os.environ, PYTHONIOENCODING="utf-8")).strip())
    if os.path.isdir(W): shutil.rmtree(W)
    ghi("AndroidManifest.xml", MANIFEST); ghi("res/values/s.xml", STYLE); ghi("res/mipmap-anydpi-v26/icon.xml", ICON); ghi("src/Man.java", JAVA); icon()
    h = open(os.path.join(T, "goc_chup_dt.html"), encoding="utf-8").read()
    a = '<button class="nut dk" id="nin" onclick="print()">'; assert h.count(a) == 1   # app khong in duoc
    ghi("assets/index.html", h.replace(a, a.replace(">", " hidden style=\"display:none\">")).replace("<script>\n// canvas nam", ('' if CK else '<script src="pose/ds.js"></script>') + '<script src="wifi_dt.js"></script><script src="so_tay.js"></script><script>\n// canvas nam', 1))
    for f in ("wifi_dt.js", "so_tay.js"): shutil.copy(os.path.join(GOC, "_tools", f), os.path.join(W, "assets"))
    if os.path.isdir(POSE) and not CK: shutil.copytree(POSE, os.path.join(W, "assets", "pose"))   # anh dang mau: chi nam trong app, khong dua len link
    p = lambda *x: os.path.join(W, *x)
    chay(os.path.join(BT, "aapt2.exe"), "compile", "--dir", p("res"), "-o", p("res.zip"))
    ma = int(time.time() // 60 - 29000000); ten = time.strftime("%Y.%m.%d")
    chay(os.path.join(BT, "aapt2.exe"), "link", "-o", p("a.apk"), "-I", JAR, "--manifest", p("AndroidManifest.xml"), "-A", p("assets"), "-0", "jpg", "--min-sdk-version", "29", "--target-sdk-version", "34", "--version-code", str(ma), "--version-name", ten, p("res.zip"))
    os.makedirs(p("lop")); os.makedirs(p("dex"))
    chay(javac, "-encoding", "UTF-8", "-source", "11", "-target", "11", "-classpath", JAR, "-d", p("lop"), p("src", "Man.java"))
    chay(java, "-cp", os.path.join(BT, "lib", "d8.jar"), "com.android.tools.r8.D8", "--release", "--min-api", "29", "--lib", JAR, "--output", p("dex"), *glob.glob(p("lop", "local", "gocchup", "mohinh", "*.class")))
    with zipfile.ZipFile(p("a.apk"), "a", zipfile.ZIP_DEFLATED) as z: z.write(p("dex", "classes.dex"), "classes.dex")
    chay(os.path.join(BT, "zipalign.exe"), "-f", "4", p("a.apk"), p("b.apk"))
    ks, mk = os.path.join(KHOA, "goc_chup.p12"), os.path.join(KHOA, "mat_khau.txt")
    if not os.path.exists(ks):
        os.makedirs(KHOA, exist_ok=True); open(mk, "w").write(secrets.token_hex(16))
        chay(keytool, "-genkeypair", "-keystore", ks, "-storetype", "PKCS12", "-storepass:file", mk, "-alias", "gc", "-keyalg", "RSA", "-keysize", "2048", "-validity", "18000", "-dname", "CN=Goc chup mo hinh")
    os.makedirs(RA, exist_ok=True); ra = os.path.join(RA, "goc_chup_cong_khai.apk" if CK else "goc_chup.apk"); ky = os.path.join(BT, "lib", "apksigner.jar")
    chay(java, "-jar", ky, "sign", "--ks", ks, "--ks-pass", "file:" + mk, "--out", ra, p("b.apk"))
    print(chay(java, "-jar", ky, "verify", "--verbose", ra).strip()[:300])
    print(chay(os.path.join(BT, "aapt2.exe"), "dump", "badging", ra)[:900])
    if os.path.exists(ra + ".idsig"): os.remove(ra + ".idsig")
    print("XONG", ra, os.path.getsize(ra) // 1024, "KB")

main()
