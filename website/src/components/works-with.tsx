import {
  ClaudeLogo,
  GitHubLogo,
  JiraLogo,
  LinearLogo,
  OpenAiLogo,
  TickTickLogo,
} from "~/components/icons";

/** What the stable download supports, mirrored by /docs#supported. */
const TOOLS = [
  { name: "Claude Code", Logo: ClaudeLogo },
  { name: "Codex", Logo: OpenAiLogo },
  { name: "GitHub", Logo: GitHubLogo },
  { name: "Linear", Logo: LinearLogo },
  { name: "Jira", Logo: JiraLogo },
  { name: "TickTick", Logo: TickTickLogo },
];

export function WorksWith() {
  return (
    <ul className="works" aria-label="Works with">
      {TOOLS.map(({ name, Logo }) => (
        <li key={name}>
          <Logo size={15} />
          {name}
        </li>
      ))}
    </ul>
  );
}
