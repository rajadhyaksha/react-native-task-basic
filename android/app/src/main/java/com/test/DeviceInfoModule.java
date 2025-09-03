package com.test;

import android.os.Build;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;

public class DeviceInfoModule extends ReactContextBaseJavaModule {

    DeviceInfoModule(ReactApplicationContext context) {
        super(context);
    }

    @Override
    public String getName() {
        return "DeviceInfoModule";
    }

    @ReactMethod
    public void getDeviceInfo(Promise promise) {
        try {
            WritableMap deviceInfo = Arguments.createMap();
            
            // OS Version information
            deviceInfo.putString("osVersion", Build.VERSION.RELEASE);
            deviceInfo.putInt("apiLevel", Build.VERSION.SDK_INT);
            deviceInfo.putString("codename", Build.VERSION.CODENAME);
            
            // Device information
            deviceInfo.putString("manufacturer", Build.MANUFACTURER);
            deviceInfo.putString("model", Build.MODEL);
            deviceInfo.putString("brand", Build.BRAND);
            deviceInfo.putString("device", Build.DEVICE);
            deviceInfo.putString("product", Build.PRODUCT);
            
            // Build information
            deviceInfo.putString("buildId", Build.ID);
            deviceInfo.putString("buildType", Build.TYPE);
            deviceInfo.putString("buildTime", String.valueOf(Build.TIME));
            
            // Hardware information
            deviceInfo.putString("hardware", Build.HARDWARE);
            deviceInfo.putString("board", Build.BOARD);
            deviceInfo.putString("bootloader", Build.BOOTLOADER);
            
            // Additional system info
            deviceInfo.putString("fingerprint", Build.FINGERPRINT);
            deviceInfo.putString("host", Build.HOST);
            deviceInfo.putString("tags", Build.TAGS);
            deviceInfo.putString("user", Build.USER);
            
            promise.resolve(deviceInfo);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to get device info", e);
        }
    }

    @ReactMethod
    public void getOSVersion(Promise promise) {
        try {
            promise.resolve(Build.VERSION.RELEASE);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to get OS version", e);
        }
    }

    @ReactMethod
    public void getApiLevel(Promise promise) {
        try {
            promise.resolve(Build.VERSION.SDK_INT);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to get API level", e);
        }
    }

    @ReactMethod
    public void getDeviceName(Promise promise) {
        try {
            String deviceName = Build.MANUFACTURER + " " + Build.MODEL;
            promise.resolve(deviceName);
        } catch (Exception e) {
            promise.reject("ERROR", "Failed to get device name", e);
        }
    }
}