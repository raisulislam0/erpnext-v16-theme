// Prefer Desktop Icon "Icon Image" (attach) over bundled SVGs (e.g. assets.svg, buying.svg).
// Monkey patch frappe.utils.get_desktop_icon to prefer the "Icon Image" field over the bundled SVGs.
// IIFE (Immediately Invoked Function Expression) to avoid polluting the global namespace.

(function () {
	const utils = frappe.utils;
	if (!utils || !utils.get_desktop_icon) return;

	const original = utils.get_desktop_icon.bind(utils);

	utils.get_desktop_icon = function (icon_name, variant) {
		const icon_data = utils.get_desktop_icon_by_label(icon_name);
		if (icon_data?.icon_image) {
			const url = String(icon_data.icon_image).trim();
			if (!url) return original(icon_name, variant);
			return url.startsWith("/") ? url : `/${url}`;
		}
		return original(icon_name, variant);
	};
})();
