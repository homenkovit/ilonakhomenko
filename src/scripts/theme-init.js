// Runs inline in <head> before first paint to avoid a theme flash.
// Its CSP hash is registered in BaseLayout.astro.
(() => {
	const saved = localStorage.getItem("theme");
	if (saved === "dark" || saved === "light") {
		document.documentElement.setAttribute("data-theme", saved);
		document.documentElement.style.colorScheme = saved;
	} else {
		document.documentElement.removeAttribute("data-theme");
		document.documentElement.style.colorScheme = window.matchMedia("(prefers-color-scheme: dark)")
			.matches
			? "dark"
			: "light";
	}
	const active = saved === "dark" || saved === "light" ? saved : "auto";
	document.querySelectorAll(".theme-switcher button").forEach((btn) => {
		btn.setAttribute(
			"aria-checked",
			btn.getAttribute("data-theme-value") === active ? "true" : "false",
		);
	});
})();
