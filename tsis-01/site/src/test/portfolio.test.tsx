import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "@/i18n/LanguageContext";
import { validateContact } from "@/lib/contact-validation";
import { en } from "@/i18n/en";
import { kk } from "@/i18n/kk";
import { ru } from "@/i18n/ru";

function LanguageHarness() {
  const { lang, t, setLang } = useLanguage();
  return (
    <div>
      <span data-testid="current-lang">{lang}</span>
      <h1>{t.hero.name}</h1>
      <p>{t.hero.subtitle}</p>
      <button type="button" onClick={() => setLang("kk")}>
        ҚАЗ
      </button>
      <button type="button" onClick={() => setLang("ru")}>
        РУС
      </button>
      <button type="button" onClick={() => setLang("en")}>
        ENG
      </button>
    </div>
  );
}

describe("Trilingual dictionaries and switching", () => {
  it("switches between EN, KK, and RU and updates document.documentElement.lang", () => {
    render(
      <LanguageProvider>
        <LanguageHarness />
      </LanguageProvider>
    );

    expect(document.documentElement.lang).toBe("en");
    expect(
      screen.getByText("Information Systems Student at KBTU")
    ).toBeInTheDocument();

    fireEvent.click(screen.getByText("ҚАЗ"));
    expect(document.documentElement.lang).toBe("kk");
    expect(
      screen.getByText("ҚБТУ-дың ақпараттық жүйелер студенті")
    ).toBeInTheDocument();

    fireEvent.click(screen.getByText("РУС"));
    expect(document.documentElement.lang).toBe("ru");
    expect(
      screen.getByText("Студентка информационных систем в КБТУ")
    ).toBeInTheDocument();
  });

  it("explicitly distinguishes Student Portal CLI as a terminal CLI tool in all 3 languages", () => {
    for (const dict of [en, kk, ru]) {
      const cli = dict.projects.items.find(
        (p) => p.name === "Student Portal CLI"
      );
      expect(cli).toBeDefined();
      expect(cli?.tags).toContain("CLI");
      expect(cli?.type.toLowerCase()).toContain("cli");
      expect(cli?.description.length).toBeGreaterThan(30);
    }
  });
});

describe("Contact form client-side validation", () => {
  it("rejects empty or invalid inputs and accepts valid submissions", () => {
    expect(
      validateContact({ name: "", email: "bad", message: "short" })
    ).toEqual({
      name: "nameRequired",
      email: "emailInvalid",
      message: "messageShort",
    });

    expect(
      validateContact({
        name: "Aruzhan",
        email: "aruzhan@example.com",
        message: "Hello Esra, great portfolio!",
      })
    ).toEqual({});
  });
});