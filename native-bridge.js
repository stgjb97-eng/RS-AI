// Capacitor native bridge helpers. Native methods work after integrating android-native/ files.
window.RSNative = {
  async listApps() {
    if (!window.Capacitor?.isNativePlatform?.()) return [];
    try { const r = await window.Capacitor.Plugins.RSAssistant.listApps(); return r.apps || []; }
    catch (_) { return []; }
  },
  async openApp(packageName) {
    if (!window.Capacitor?.isNativePlatform?.()) throw new Error("অ্যাপ খোলার সুবিধা Android অ্যাপে ব্যবহার করুন।");
    return window.Capacitor.Plugins.RSAssistant.openApp({packageName});
  },
  async speak(text) {
    if (!window.Capacitor?.isNativePlatform?.()) return;
    try { await window.Capacitor.Plugins.RSAssistant.speak({text}); } catch (_) {}
  }
};
