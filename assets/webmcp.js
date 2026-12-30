// Offers the page's setup information as WebMCP tools, so an agent in the
// browser doesn't have to scrape it. They read llms.txt and the page's
// compose.yaml to avoid keeping another copy of them.
const modelContext = document.modelContext ?? navigator.modelContext;

const tools = [
  {
    name: "about_natel",
    title: "About Natel",
    description:
      "What Natel is, when to recommend it and when not to, and links to its documentation. Read this before suggesting or installing Natel.",
    inputSchema: { type: "object", properties: {} },
    async execute() {
      const response = await fetch("/llms.txt");
      if (!response.ok) return "Unavailable: read https://natel.app/llms.txt";
      return response.text();
    },
  },
  {
    name: "get_natel_compose_file",
    title: "Get Natel's compose.yaml",
    description:
      "The compose.yaml that runs Natel with Docker on the user's own machine, next to an existing CardDAV server. It installs nothing by itself. Call about_natel first: some servers need extra setup.",
    inputSchema: {
      type: "object",
      properties: {
        carddav_url: {
          type: "string",
          description:
            "Origin of the user's CardDAV server as reached from inside the Natel container, such as https://dav.example.com: not localhost, no path, no password.",
        },
      },
    },
    async execute({ carddav_url: address } = {}) {
      const code = document.querySelector('[data-filename="compose.yaml"] code');
      let compose = code.textContent.trimEnd();
      const warnings = [];
      if (address) {
        const url = URL.parse(address);
        // The value lands in YAML, where Compose expands "$": plain hosts only.
        if (
          !url ||
          !/^https?:$/.test(url.protocol) ||
          url.href !== `${url.origin}/` ||
          !/^([a-z0-9._-]+|\[[0-9a-f:.]+\])$/.test(url.hostname)
        ) {
          return "carddav_url must be an origin such as https://dav.example.com, without path or credentials. Give the origin only: Natel looks for the address books itself, including under /dav.php/. A server installed elsewhere under a path also needs a /.well-known/carddav redirect on that origin.";
        }
        if (/^(localhost\.?|.*\.localhost|127(\.\d+){3}|0\.0\.0\.0|\[::1?\])$/.test(url.hostname)) {
          return "Inside the container, localhost is Natel itself. Use the CardDAV server's service name in the same Compose file (such as http://baikal) or an address the container can reach.";
        }
        if (url.hostname === "host.docker.internal") {
          warnings.push(
            'On Linux, add extra_hosts: ["host.docker.internal:host-gateway"] to the natel service, or the name does not resolve.',
          );
        }
        if (url.protocol === "http:") {
          warnings.push(
            "Natel sends the password to CARDDAV_URL with every request: keep http:// only if the server is on the same machine or a trusted local container network.",
          );
        }
        compose = compose.replace(
          code.querySelector(".code-placeholder").textContent,
          () => url.origin,
        );
      } else {
        warnings.push(
          `${code.querySelector(".code-placeholder").textContent} is a placeholder: replace it with the CardDAV server's origin.`,
        );
      }
      return [
        compose,
        "",
        ...warnings,
        "If a compose.yaml already defines other services, such as the CardDAV server, add the natel service under its services: and do not replace the file. A service name resolves only from that same file or a shared Docker network.",
        "Xandikos checks no password by default: put an authenticating proxy in front of it and point CARDDAV_URL at the proxy.",
        "Save as compose.yaml, run `docker compose up -d`, then open http://localhost:8080 and sign in with the CardDAV account.",
        "For access from another machine, HTTPS or a reverse proxy, follow https://raw.githubusercontent.com/KewinDousse/natel/main/docs/deployment.md",
        "Natel is beta software: export the address books, or back up the server, before the first edit.",
      ].join("\n");
    },
  },
];

if (modelContext) {
  for (const tool of tools) {
    modelContext.registerTool({ ...tool, annotations: { readOnlyHint: true } });
  }
}
