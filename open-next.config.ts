import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Sem cache incremental no R2: a página é estática e o R2 pode cobrar.
export default defineCloudflareConfig({});
