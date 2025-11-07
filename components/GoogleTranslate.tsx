"use client"

import { useEffect } from "react"

declare global {
  interface Window {
    googleTranslateElementInit?: () => void
    google?: any
  }
}

export function GoogleTranslate() {
  useEffect(() => {
    const addScript = document.createElement("script")
    addScript.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    document.body.appendChild(addScript)

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,pt,es",
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
        },
        "google_translate_element"
      )
    }
  }, [])

  return (
    <div
      id="google_translate_element"
      className="fixed top-4 right-4 z-50 rounded-lg shadow-lg bg-white dark:bg-slate-800 p-2 border border-slate-200 dark:border-slate-700"
    ></div>
  )
}
