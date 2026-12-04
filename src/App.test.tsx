import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

const weddingPlatform =
  "A wedding-planning platform taken from first concept to 500+ daily users";

describe("Portfolio visitor journeys", () => {
  beforeEach(() => window.history.replaceState({}, "", "/"));

  it("presents the whole portfolio on one page, in reading order", () => {
    const { container } = render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "I take web products from first concept to daily use.",
    );
    expect(
      [...container.querySelectorAll("main section[id]")].map(
        (section) => section.id,
      ),
    ).toEqual(["projects", "services", "about", "experience", "contact"]);
    const hero = within(
      screen.getByRole("region", { name: /I take web products/ }),
    );
    expect(hero.getByRole("link", { name: "View projects" })).toHaveAttribute(
      "href",
      "#projects",
    );
    expect(
      hero.getByRole("img", { name: "Portrait of Igor Borisenko" }),
    ).toHaveAttribute("src", "/portrait.webp");
    expect(
      hero.getByText(
        "Hi, I'm Igor, a senior full-stack developer based in Batumi, Georgia.",
      ),
    ).toBeInTheDocument();
    expect(hero.getByText("Available for remote work")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "The right stack for the job." }),
    ).toBeInTheDocument();
    expect(screen.queryByText("From idea to screen.")).not.toBeInTheDocument();
    expect(
      screen.queryByLabelText("My approach to product development"),
    ).not.toBeInTheDocument();
  });

  it("links the header navigation to sections of the same page", () => {
    render(<App />);
    const navigation = within(screen.getByRole("navigation"));
    expect(
      navigation.getAllByRole("link").map((link) => link.getAttribute("href")),
    ).toEqual(["#projects", "#services", "#about", "#experience", "#contact"]);
  });

  it("brands the site as igorborisenko.dev under Igor's full name", () => {
    render(<App />);
    const wordmark = within(screen.getByRole("banner")).getByRole("link", {
      name: "igorborisenko.dev home",
    });
    expect(wordmark).toHaveTextContent("igorborisenko.dev");
    expect(wordmark).toHaveAttribute("href", "#top");
    expect(document.title).toBe("Igor Borisenko — Senior Full-stack Developer");
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent(/© \d{4}/);
    expect(footer).not.toHaveTextContent(/Igor Borisenko|Crafted/);
  });

  it("titles the eight Projects by outcome and never names a product", () => {
    render(<App />);
    const headlines = [
      weddingPlatform,
      "A nutrition and training MVP launched in six months and grown to 10K+ users",
      "Invoice automation that cut restaurant food costs by up to 5%",
      "A construction-supplies marketplace launched on a shared component library",
      "Booking and session modules for a cross-platform app rated 4.5 stars",
      "A real-time team workspace delivered for web, desktop and mobile",
      "A legacy plant-discovery app migrated to modern Angular",
      "Smoother registration and booking for a home-care service",
    ];
    const projects = within(document.getElementById("projects")!);
    expect(
      projects
        .getAllByRole("heading", { level: 3 })
        .slice(0, 8)
        .map((heading) => heading.textContent),
    ).toEqual(headlines);
    for (const headline of headlines)
      expect(
        projects.getByRole("button", { name: `Read case study: ${headline}` }),
      ).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(
      /hochzeit|parametric|pyjam|heldyn|wild\s?food|hit\s?my\s?macros|my\s?diet\s?meal\s?plan|food\s?razor|go\s?pingu/i,
    );
  });

  it("shows the Experience timeline titled by kind of product", () => {
    render(<App />);
    const experience = within(document.getElementById("experience")!);
    expect(
      experience
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual([
      "Wedding-planning platform",
      "Home-care booking platform",
      "Nutrition and training platform",
      "Construction-supplies marketplace",
      "Cross-platform social app",
      "Team project-management app",
      "Restaurant cost-management platform",
      "Plant catalogue application",
    ]);
    expect(
      screen.getByText("Daily users on a wedding platform"),
    ).toBeInTheDocument();
  });

  it("opens a Case study and restores focus when closed", async () => {
    const user = userEvent.setup();
    render(<App />);
    const trigger = screen.getByRole("button", {
      name: `Read case study: ${weddingPlatform}`,
    });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: weddingPlatform });
    expect(
      within(dialog).getByText("Solution & architecture"),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("15,000+")).toBeInTheDocument();
    expect(within(dialog).queryAllByRole("link")).toEqual([]);
    expect(document.body.style.overflow).toBe("hidden");
    await user.click(
      within(dialog).getByRole("button", { name: "Close dialog" }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
    expect(trigger).toHaveFocus();
  });

  it("opens the case study from anywhere on the Project block", async () => {
    const user = userEvent.setup();
    render(<App />);
    const trigger = screen.getByRole("button", {
      name: `Read case study: ${weddingPlatform}`,
    });
    await user.click(trigger.closest("article")!.querySelector("img")!);
    const dialog = screen.getByRole("dialog", { name: weddingPlatform });
    await user.click(
      within(dialog).getByRole("button", { name: "Close dialog" }),
    );
    expect(trigger).toHaveFocus();
  });

  it("opens the short contract Project's case study", async () => {
    const user = userEvent.setup();
    render(<App />);
    const headline =
      "Smoother registration and booking for a home-care service";
    await user.click(
      screen.getByRole("button", { name: `Read case study: ${headline}` }),
    );
    expect(
      within(screen.getByRole("dialog", { name: headline })).getByRole(
        "heading",
        { name: "The work" },
      ),
    ).toBeInTheDocument();
  });

  it("opens navigation and closes it after an anchor selection", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Open navigation" }));
    expect(
      screen.getByRole("button", { name: "Close navigation" }),
    ).toHaveAttribute("aria-expanded", "true");
    await user.click(
      within(screen.getByRole("navigation")).getByRole("link", {
        name: "Projects",
      }),
    );
    expect(
      screen.getByRole("button", { name: "Open navigation" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("shows the owner's contact links and résumé download", () => {
    render(<App />);
    expect(
      screen
        .getByRole("region", { name: "Let's build something great." })
        .querySelector("a[href^='mailto:']"),
    ).toHaveAttribute("href", "mailto:ghostmania2@gmail.com");
    const contact = within(document.getElementById("contact")!);
    expect(contact.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/igor-borisenko-dev/",
    );
    expect(contact.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
      "href",
      "https://github.com/ghostmania",
    );
    expect(contact.getByRole("link", { name: /Telegram/ })).toHaveAttribute(
      "href",
      "https://t.me/ghostmania2",
    );
    const resume = screen.getByRole("link", { name: /Download resume/i });
    expect(resume).toHaveAttribute("href", "/resume.pdf");
    expect(resume).toHaveAttribute("download");
  });

  it("closes the mobile menu with Escape and returns focus to its toggle", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Open navigation" }));
    await user.keyboard("a{Escape}");
    expect(
      screen.getByRole("button", { name: "Open navigation" }),
    ).toHaveFocus();
  });

  it("closes mobile navigation from the header contact call to action", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Open navigation" }));
    await user.click(
      within(screen.getByRole("banner")).getByRole("link", {
        name: "Contact me",
      }),
    );
    expect(
      screen.getByRole("button", { name: "Open navigation" }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps keyboard focus in the dialog and synchronizes native cancellation", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole("button", {
        name: `Read case study: ${weddingPlatform}`,
      }),
    );
    const dialog = screen.getByRole("dialog");
    const close = within(dialog).getByRole("button", { name: "Close dialog" });
    await user.tab();
    expect(dialog.contains(document.activeElement)).toBe(true);
    await user.tab({ shift: true });
    expect(close).toHaveFocus();
    await user.keyboard("a");
    fireEvent(dialog, new Event("cancel", { bubbles: true, cancelable: true }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes only on backdrop clicks, not on dialog content", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(
      screen.getByRole("button", {
        name: `Read case study: ${weddingPlatform}`,
      }),
    );
    const dialog = screen.getByRole("dialog");
    fireEvent.click(
      within(dialog).getByRole("heading", { name: weddingPlatform }),
    );
    fireEvent.click(dialog, { clientX: 0, clientY: 0 });
    expect(dialog).toBeInTheDocument();
    fireEvent.click(dialog, { clientX: -1, clientY: -1 });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
