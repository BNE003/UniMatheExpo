/**
 * Config-Plugin: verbietet anderen Apps, den Ton der App mitzuschneiden
 * (android:allowAudioPlaybackCapture="false").
 *
 * Gegenstück zum Stummschalten bei Bildschirmaufnahmen in der iOS-App (ProtectedVideoPlayer.swift):
 * FLAG_SECURE (expo-screen-capture) schwärzt nur das Bild, Aufnahme-Apps könnten den Ton der
 * Lernvideos über AudioPlaybackCapture trotzdem aufzeichnen.
 */
const { AndroidConfig, withAndroidManifest } = require('expo/config-plugins');

module.exports = function withNoAudioPlaybackCapture(config) {
  return withAndroidManifest(config, (cfg) => {
    const app = AndroidConfig.Manifest.getMainApplicationOrThrow(cfg.modResults);
    app.$['android:allowAudioPlaybackCapture'] = 'false';
    return cfg;
  });
};
