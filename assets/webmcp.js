// Offers the page's setup information as WebMCP tools, so an agent in the
// browser doesn't have to scrape it. Both tools read what the site already
// publishes, so there is no second copy of the facts to keep up to date.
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
      "The compose.yaml that runs Natel with Docker on the user's own machine, next to an existing CardDAV server. It installs nothing by itself.",
    inputSchema: {
      type: "object",
      properties: {
        carddav_url: {
          type: "string",
          description:
            "Origin of the user's CardDAV server, such as https://dav.example.com: no path, no password.",
        },
      },
    },
    async execute({ carddav_url: address } = {}) {
      const code = document.querySelector('[data-filename="compose.yaml"] code');
      let compose = code.textContent.trimEnd();
      if (address) {
        const url = URL.parse(address);
        // An origin only: the value lands in YAML and must carry no secret.
        if (!url || !/^https?:$/.test(url.protocol) || url.href !== `${url.origin}/`) {
          return "carddav_url must be an origin such as https://dav.example.com, without path or credentials.";
        }
        compose = compose.replace(
          code.querySelector(".code-placeholder").textContent,
          () => url.origin,
        );
      }
      return [
        compose,
        "",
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
