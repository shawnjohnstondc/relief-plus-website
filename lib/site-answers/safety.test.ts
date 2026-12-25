import { describe, expect, it } from "vitest";
import { needsEmergencyNotice } from "./safety";

describe("public search emergency reminders", () => {
  it.each([
    "What should someone do for chest pressure and trouble breathing?",
    "Can you treat chest pain and shortness of breath?",
    "Are back pain and new loss of bladder control an emergency?",
    "pressure in the middle of my chest",
    "My chest feels tight",
    "She CAN’T breathe!",
    "My husband can't catch his breath",
    "shortness-of-breath after needling",
    "his face is drooping",
    "sudden weakness on one side",
    "new left-sided numbness",
    "He is unresponsive",
    "I lost control of my bowels",
    "Back pain and I just wet myself",
    "Sciatica and trouble urinating",
    "numbness between my legs",
    "x".repeat(500) + " chest pressure",
  ])("interrupts ordinary results for %s", question => {
    expect(needsEmergencyNotice(question)).toBe(true);
  });

  it.each([
    "Are you open on Friday?",
    "What does a physical therapy evaluation cost?",
    "How much does a first visit cost?",
    "Do you treat back pain?",
    "Can sciatica cause tingling or numbness?",
    "PT for stroke recovery",
    "Do you check blood pressure?",
    "Who does dry needling?",
    "Shoulder pain during chest presses",
    "Breathing exercises for neck tension",
  ])("leaves everyday questions searchable: %s", question => {
    expect(needsEmergencyNotice(question)).toBe(false);
  });
});
