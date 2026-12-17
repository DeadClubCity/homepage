const baseUrl = import.meta.env.BASE_URL;

export function withBase(path = "") {
	if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) {
		return path;
	}

	return `${baseUrl}${path.replace(/^\/+/, "")}`;
}
