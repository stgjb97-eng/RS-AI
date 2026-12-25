package com.rsai.assistant;

import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import com.getcapacitor.*;
import com.getcapacitor.annotation.*;
import java.util.*;

@CapacitorPlugin(name = "RSAssistant")
public class RSAssistantPlugin extends Plugin {
    private TextToSpeech tts;

    @Override
    public void load() {
        tts = new TextToSpeech(getContext(), status -> {
            if (status == TextToSpeech.SUCCESS) tts.setLanguage(new Locale("bn", "BD"));
        });
    }

    @PluginMethod
    public void listApps(PluginCall call) {
        PackageManager pm = getContext().getPackageManager();
        Intent intent = new Intent(Intent.ACTION_MAIN, null);
        intent.addCategory(Intent.CATEGORY_LAUNCHER);
        List<ResolveInfo> matches = pm.queryIntentActivities(intent, 0);
        JSArray apps = new JSArray();
        Set<String> seen = new HashSet<>();
        for (ResolveInfo ri : matches) {
            String pkg = ri.activityInfo.packageName;
            if (seen.add(pkg)) {
                JSObject app = new JSObject();
                app.put("name", ri.loadLabel(pm).toString());
                app.put("packageName", pkg);
                apps.put(app);
            }
        }
        JSObject result = new JSObject();
        result.put("apps", apps);
        call.resolve(result);
    }

    @PluginMethod
    public void openApp(PluginCall call) {
        String pkg = call.getString("packageName", "");
        if (pkg.isEmpty()) { call.reject("packageName is required"); return; }
        Intent launch = getContext().getPackageManager().getLaunchIntentForPackage(pkg);
        if (launch == null) { call.reject("এই অ্যাপটি ইনস্টল নেই বা খোলা যাচ্ছে না"); return; }
        launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(launch);
        call.resolve();
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text", "");
        if (tts == null || text.isEmpty()) { call.reject("Text-to-speech unavailable"); return; }
        // Android uses installed system voices. User can change voice in Android TTS settings.
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "rs-ai-utterance");
        call.resolve();
    }

    @Override
    protected void handleOnDestroy() {
        if (tts != null) { tts.stop(); tts.shutdown(); }
    }
}
