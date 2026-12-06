import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.nealaringale.datebrew",
  appName: "DateBrew",
  webDir: "out",
  android: {
    allowMixedContent: false
  }
};

export default config;
