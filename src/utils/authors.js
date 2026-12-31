export function normalizeAuthorReference(reference) {
	return String(reference)
		.replace(/^src\/authors\//, "")
		.replace(/\.json$/, "")
		.split("/")
		.pop()
		.toLowerCase();
}

export function resolveAuthors(authorReferences, authorEntries) {
	const references = Array.isArray(authorReferences)
		? authorReferences
		: authorReferences
			? [authorReferences]
			: [];

	return references
		.map((reference) => {
			const authorReference =
				typeof reference === "object" && reference !== null
					? reference.author
					: reference;
			if (!authorReference) return undefined;

			const normalizedReference =
				normalizeAuthorReference(authorReference);

			return authorEntries.find((author) => {
				const candidates = [
					author.id,
					author.data.slug,
					normalizeAuthorReference(author.id),
				];

				return candidates.some(
					(candidate) =>
						normalizeAuthorReference(candidate) ===
						normalizedReference,
				);
			});
		})
		.filter(Boolean);
}
