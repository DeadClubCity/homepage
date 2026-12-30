import { defineConfig } from "tinacms";
import { siteBasePath } from "../site.config.mjs";

// Your hosting provider likely exposes this as an environment variable
const branch = process.env.HEAD || "main";

export default defineConfig({
	branch,
	clientId: process.env.TINACLIENTID, // Get this from tina.io
	token: process.env.TINATOKEN, // Get this from tina.io

	build: {
		basePath: siteBasePath.replace(/^\/+|\/+$/g, ""),
		outputFolder: "admin",
		publicFolder: "public",
	},
	media: {
		tina: {
			mediaRoot: "assets",
			publicFolder: "public",
		},
	},
	schema: {
		collections: [
			{
				name: "author",
				label: "Authors",
				path: "src/authors",
				format: "json",
				defaultItem: () => ({
					name: "New Author",
					slug: "new-author",
				}),
				ui: {
					filename: {
						readonly: false,
						slugify: (values) => {
							return values?.slug
								?.toLowerCase()
								.replace(/ /g, "-");
						},
					},
				},
				fields: [
					{
						name: "name",
						label: "Name",
						type: "string",
						isTitle: true,
						required: true,
					},
					{
						name: "slug",
						label: "Slug",
						type: "string",
						required: true,
					},
					{
						name: "bio",
						label: "Bio",
						type: "string",
						ui: {
							component: "textarea",
						},
					},
					{
						name: "avatar",
						label: "Avatar",
						type: "image",
					},
					{
						name: "website",
						label: "Website",
						type: "string",
					},
				],
			},
			{
				label: "Site Settings",
				name: "settings",
				path: "src/settings",
				format: "json",
				fields: [
					{
						type: "string",
						label: "Site Title",
						name: "title",
					},
					{
						type: "string",
						label: "Site subtitle",
						name: "subtitle",
					},
				],
				ui: {
					allowedActions: {
						create: false,
						delete: false,
					},
				},
			},
			{
				name: "post",
				label: "Posts",
				path: "posts",
				defaultItem: () => ({
					title: "New Post",
					added: new Date(),
					tags: [],
				}),
				ui: {
					dateFormat: "MMM DD YYYY",
					filename: {
						readonly: false,
						slugify: (values) => {
							return values?.slug
								?.toLowerCase()
								.replace(/ /g, "-");
						},
					},
				},
				fields: [
					{
						name: "title",
						label: "Title",
						type: "string",
						isTitle: true,
						required: true,
					},
					{
						label: "Slug",
						name: "slug",
						type: "string",
						required: true,
					},
					{
						label: "Description",
						name: "description",
						type: "string",
						required: true,
					},
					{
						label: "Tags",
						name: "tags",
						type: "string",
						list: true,
						options: [
							{
								value: "technisches",
								label: "Technisches",
							},
							{
								value: "gesundheit",
								label: "Gesundheit",
							},
							{
								value: "ereignisse",
								label: "Ereignisse",
							},
							{
								value: "sport",
								label: "Sport",
							},
							{
								value: "familie",
								label: "Familie",
							},
							{
								value: "fasten",
								label: "Fasten",
							},
							{
								value: "kunst",
								label: "Kunst",
							},
							{
								value: "projekte",
								label: "Projekte",
							},
						],
					},
					{
						label: "Authors",
						name: "author",
						type: "reference",
						collections: ["author"],
					},
					{
						label: "Co-author",
						name: "coAuthor",
						type: "reference",
						collections: ["author"],
					},
					{
						label: "Added",
						name: "added",
						type: "datetime",
						dateFormat: "MMM DD YYYY",
						required: true,
					},
					{
						label: "Updated",
						name: "updated",
						type: "datetime",
						dateFormat: "MMM DD YYYY",
					},
					{
						type: "rich-text",
						name: "body",
						label: "Body",
						isBody: true,
					},
				],
			},
		],
	},
	search: {
		tina: {
			indexerToken: process.env.TINASEARCH,
			stopwordLanguages: ["eng"],
		},
		indexBatchSize: 50,
		maxSearchIndexFieldLength: 100,
	},
});
