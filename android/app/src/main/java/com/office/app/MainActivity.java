package com.office.app;

import android.app.Activity;
import android.graphics.Bitmap;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.ProgressBar;

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

public class MainActivity extends Activity {

    private static final String REMOTE_URL = "http://47.95.208.16/?app=1";
    private static final String REMOTE_HOST = "47.95.208.16";

    private WebView webView;
    private ProgressBar progressBar;

    private static final Map<String, String> MIME_TYPES = new HashMap<>();

    static {
        MIME_TYPES.put("js", "application/javascript");
        MIME_TYPES.put("css", "text/css");
        MIME_TYPES.put("html", "text/html");
        MIME_TYPES.put("json", "application/json");
        MIME_TYPES.put("svg", "image/svg+xml");
        MIME_TYPES.put("png", "image/png");
        MIME_TYPES.put("jpg", "image/jpeg");
        MIME_TYPES.put("jpeg", "image/jpeg");
        MIME_TYPES.put("gif", "image/gif");
        MIME_TYPES.put("ico", "image/x-icon");
        MIME_TYPES.put("woff2", "font/woff2");
        MIME_TYPES.put("woff", "font/woff");
        MIME_TYPES.put("ttf", "font/ttf");
        MIME_TYPES.put("eot", "application/vnd.ms-fontobject");
        MIME_TYPES.put("webmanifest", "application/manifest+json");
        MIME_TYPES.put("apk", "application/vnd.android.package-archive");
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        webView = findViewById(R.id.webview);
        progressBar = findViewById(R.id.progressBar);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        settings.setAllowFileAccess(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageStarted(WebView view, String url, Bitmap favicon) {
                progressBar.setVisibility(View.VISIBLE);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                progressBar.setVisibility(View.GONE);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return false;
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                String url = request.getUrl().toString();

                // Serve _next/static assets from local bundle
                if (url.contains("/_next/static/")) {
                    int idx = url.indexOf("/_next/static/");
                    String assetPath = url.substring(idx + 1); // remove leading /
                    try {
                        InputStream is = getAssets().open(assetPath);
                        String mime = getMimeType(assetPath);
                        return new WebResourceResponse(mime, "UTF-8", is);
                    } catch (IOException e) {
                        // Asset not found, fall through to network
                    }
                }

                // Serve public/ static files from local bundle
                String path = request.getUrl().getPath();
                if (path != null && !path.isEmpty() && !path.equals("/")) {
                    String publicPath = path.substring(1); // remove leading /
                    // Only intercept known static file types, not API/page routes
                    String ext = getExtension(publicPath);
                    if (ext != null && MIME_TYPES.containsKey(ext) && !publicPath.contains("/")) {
                        try {
                            InputStream is = getAssets().open(publicPath);
                            String mime = MIME_TYPES.get(ext);
                            return new WebResourceResponse(mime, "UTF-8", is);
                        } catch (IOException e) {
                            // Not found locally, let it go to network
                        }
                    }
                }

                return super.shouldInterceptRequest(view, request);
            }
        });

        webView.setWebChromeClient(new WebChromeClient());
        webView.loadUrl(REMOTE_URL);
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK && webView.canGoBack()) {
            webView.goBack();
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    private String getMimeType(String path) {
        String ext = getExtension(path);
        if (ext != null && MIME_TYPES.containsKey(ext)) {
            return MIME_TYPES.get(ext);
        }
        return "application/octet-stream";
    }

    private String getExtension(String path) {
        int dot = path.lastIndexOf('.');
        if (dot >= 0 && dot < path.length() - 1) {
            return path.substring(dot + 1).toLowerCase();
        }
        return null;
    }
}
