export interface paths {
	'/blogs/authors': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all blog authors
		 * @description The "Get all blog authors" API returns the blog authors for a given location ID.
		 */
		get: operations['get-all-blog-authors-by-location']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/blogs/categories': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all blog categories
		 * @description The "Get all blog categories" API returns the blog categories for a given location ID.
		 */
		get: operations['get-all-categories-by-location']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/blogs/posts': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create Blog Post
		 * @description The "Create Blog Post" API allows you to create a blog post for any given blog site.
		 */
		post: operations['create-blog-post']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/blogs/posts/{postId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Blog Post
		 * @description The "Update Blog Post" API updates an existing blog post for any given blog site.
		 */
		put: operations['update-blog-post']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/blogs/posts/all': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Blog posts by Blog ID
		 * @description The "Get Blog posts by Blog ID" API returns the blog posts for a given blog site. Use searchTerm to search across post title, description, url slug and category name.
		 */
		get: operations['get-blog-post']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/blogs/posts/post/{postId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Blog Post by ID
		 * @description The "Get Blog Post by ID" API returns a single published blog post, including its content/body, for the given location.
		 */
		get: operations['get-blog-post-by-id']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/blogs/posts/url-slug-exists': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Check url slug
		 * @description The "Check url slug" API checks whether a blog post url slug is already in use for the location. Call it before publishing a blog post.
		 */
		get: operations['check-url-slug-exists']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/blogs/site/all': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Blogs by Location ID
		 * @description The "Get Blogs by Location ID" API allows you get blogs using Location ID.
		 */
		get: operations['get-blogs']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
}
export type webhooks = Record<string, never>
export interface components {
	schemas: {
		AuthorsResponseDTO: {
			/**
			 * @description Array of authors
			 * @example [
			 *       {
			 *         "_id": "66c381b38be80858b9af62b6",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "name": "Jane Doe",
			 *         "description": "Content strategist",
			 *         "imageUrl": "https://storage.googleapis.com/blog-assets/authors/jane.png"
			 *       }
			 *     ]
			 */
			authors: components['schemas']['BlogAuthorResponseDTO'][]
			/**
			 * @description Total number of authors matching the query, ignoring limit/offset
			 * @example 42
			 */
			count: number
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		BlogAuthorResponseDTO: {
			/**
			 * @description Identifier of the author
			 * @example 66c381b38be80858b9af62b6
			 */
			_id: string
			/**
			 * @description Canonical link override for the author profile page
			 * @example https://example.com/authors/jane-doe
			 */
			canonicalLink?: string
			/**
			 * @description Short biography or description of the author
			 * @example Content strategist with 10+ years of experience.
			 */
			description?: string
			/**
			 * @description Alt text for the author profile image
			 * @example Portrait of Jane Doe
			 */
			imageAltText?: string
			/**
			 * @description Profile image URL for the author
			 * @example https://storage.googleapis.com/blog-assets/authors/jane-doe.png
			 */
			imageUrl?: string
			/**
			 * @description Sub-account (location) identifier the author belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Display name of the author
			 * @example Jane Doe
			 */
			name: string
			/**
			 * @description Role of the author within the blog (e.g., author, editor, contributor)
			 * @example author
			 */
			role?: string
			/**
			 * @description Social media profiles for the author
			 * @example [
			 *       {
			 *         "url": "https://twitter.com/example",
			 *         "type": "twitter"
			 *       },
			 *       {
			 *         "url": "https://linkedin.com/in/example",
			 *         "type": "linkedIn"
			 *       }
			 *     ]
			 */
			socials?: components['schemas']['Social'][]
			/**
			 * Format: date-time
			 * @description When the author was last updated
			 * @example 2026-05-13T17:14:57.000Z
			 */
			updatedAt?: string
		}
		BlogCategoryResponseDTO: {
			/**
			 * @description Identifier of the category
			 * @example 66c381b38be80858b9af62b6
			 */
			_id: string
			/**
			 * @description Canonical link override for the category landing page
			 * @example https://example.com/blog/category/marketing-tips
			 */
			canonicalLink?: string
			/**
			 * @description Short description of the category
			 * @example Actionable tips for marketing teams.
			 */
			description?: string
			/**
			 * @description Alt text for the category cover image
			 * @example Marketing dashboard illustration
			 */
			imageAltText?: string
			/**
			 * @description Cover image URL for the category
			 * @example https://storage.googleapis.com/blog-assets/categories/marketing-tips.png
			 */
			imageUrl?: string
			/**
			 * @description Display label shown for the category
			 * @example Marketing Tips
			 */
			label: string
			/**
			 * @description Sub-account (location) identifier the category belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * Format: date-time
			 * @description When the category was last updated
			 * @example 2026-05-13T17:14:57.000Z
			 */
			updatedAt?: string
			/**
			 * @description URL-safe slug used in the category page path
			 * @example marketing-tips
			 */
			urlSlug: string
		}
		BlogGetResponseWrapperDTO: {
			/**
			 * @description Blog sites matching the query
			 * @example [
			 *       {
			 *         "_id": "lMOzIQZne5m6zQ528sT6",
			 *         "name": "My blog"
			 *       }
			 *     ]
			 */
			data: components['schemas']['BlogResponseDTO'][]
		}
		BlogPostByIdContentResponseDTO: {
			/**
			 * @description Unique identifier of the blog post
			 * @example 66c381b38be80858b9af62b6
			 */
			_id: string
			/**
			 * @description Indicates whether the blog post is archived
			 * @example false
			 */
			archived: boolean
			/**
			 * @description Identifier of the author of the blog post
			 * @example 659ec9634a3796e4e47cc360
			 */
			author: string
			/**
			 * @description Unique identifier of the blog
			 * @example ZiMMOp3ZEdnsZ4qPAjW0
			 */
			blogId: string
			/**
			 * @description Canonical link of the blog post
			 * @example https://blog.example.com/post/test-8384
			 */
			canonicalLink: string
			/**
			 * @description Array of category IDs associated with the blog post
			 * @example [
			 *       "659ecabc4a37969a2b7cc370",
			 *       "6683abde331c041f32c07aee"
			 *     ]
			 */
			categories: string[]
			/**
			 * @description Timestamp when the blog post was created
			 * @example 2024-08-19T17:32:35.362Z
			 */
			createdAt: string
			/**
			 * @description Identifier of the current version of the blog post
			 * @example 66c381b38be80858b9af62b7
			 */
			currentVersion: string
			/**
			 * @description Description of the blog post
			 * @example Description
			 */
			description: string
			/**
			 * @description External fonts referenced by the blog post body
			 * @example [
			 *       "Inter",
			 *       "Merriweather"
			 *     ]
			 */
			externalFonts?: string[]
			/**
			 * @description Alternative text for the blog post image
			 * @example alt
			 */
			imageAltText: string
			/**
			 * @description URL of the image associated with the blog post
			 * @example https://storage.googleapis.com/blog-assets/fACm0Ojm5oC70G3DcFmE/media/66b5aa3b1745b2713a8d033f.jpeg
			 */
			imageUrl: string
			/**
			 * @description Indicates whether the blog post was generated using AI assistance
			 * @example false
			 */
			isAiGenerated: boolean
			/**
			 * @deprecated
			 * @description Deprecated. Use `isAiGenerated` instead. Kept for backwards compatibility.
			 * @example false
			 */
			isAIGenerated: boolean
			/**
			 * @description Identifier of the location associated with the blog post
			 * @example fACm0Ojm5oC70G3DcFmE
			 */
			locationId: string
			/**
			 * @description Timestamp when the blog post was published
			 * @example 2024-08-19T17:14:57.000Z
			 */
			publishedAt: string
			/**
			 * @description Full rendered HTML body of the blog post
			 * @example <p>Banana is a good source of energy...</p>
			 */
			rawHTML: string
			/**
			 * @description Estimated read time of the blog post in minutes
			 * @example 3
			 */
			readTimeInMinutes: number
			/**
			 * @description Publication status of the blog post
			 * @example PUBLISHED
			 */
			status: string
			/**
			 * @description Array of tags associated with the blog post
			 * @example [
			 *       "Apple",
			 *       "Banana"
			 *     ]
			 */
			tags: string[]
			/**
			 * @description Title of the blog post
			 * @example Banana is good source of energy
			 */
			title: string
			/**
			 * @description Table-of-contents style preference for the post
			 * @example sidebar
			 */
			tocStyle?: string
			/**
			 * @description Timestamp when the blog post was last updated
			 * @example 2024-08-19T17:32:36.182Z
			 */
			updatedAt: string
			/**
			 * @description URL slug for the blog post
			 * @example banana-good-energy
			 */
			urlSlug: string
			/**
			 * @description Word count of the blog post body
			 * @example 540
			 */
			wordCount: number
		}
		BlogPostByIdResponseWrapperDTO: {
			/**
			 * @description Object containing the requested published blog post with its content
			 * @example {
			 *       "_id": "66c381b38be80858b9af62b6",
			 *       "title": "How to grow your agency",
			 *       "rawHTML": "<p>...</p>"
			 *     }
			 */
			blogPost: components['schemas']['BlogPostByIdContentResponseDTO']
		}
		BlogPostCreateResponseWrapperDTO: {
			/**
			 * @description Object containing response data of blog post create
			 * @example {
			 *       "_id": "66c381b38be80858b9af62b6",
			 *       "title": "How to grow your agency",
			 *       "status": "PUBLISHED"
			 *     }
			 */
			data: components['schemas']['BlogPostResponseDTO']
		}
		BlogPostGetResponseWrapperDTO: {
			/**
			 * @description Blog posts matching the query
			 * @example [
			 *       {
			 *         "_id": "66c381b38be80858b9af62b6",
			 *         "title": "How to grow your agency",
			 *         "status": "PUBLISHED"
			 *       }
			 *     ]
			 */
			blogs: components['schemas']['BlogPostResponseDTO'][]
			/**
			 * @description Total number of blog posts matching the query, ignoring limit/offset
			 * @example 42
			 */
			count: number
		}
		BlogPostResponseDTO: {
			/**
			 * @description Unique identifier of the blog post
			 * @example 66c381b38be80858b9af62b6
			 */
			_id: string
			/**
			 * @description Indicates whether the blog post is archived
			 * @example false
			 */
			archived: boolean
			/**
			 * @description Identifier of the author of the blog post
			 * @example 659ec9634a3796e4e47cc360
			 */
			author: string
			/**
			 * @description Unique identifier of the blog
			 * @example ZiMMOp3ZEdnsZ4qPAjW0
			 */
			blogId: string
			/**
			 * @description Canonical link of the blog post
			 * @example https://blog.example.com/post/test-8384
			 */
			canonicalLink: string
			/**
			 * @description Array of category IDs associated with the blog post
			 * @example [
			 *       "659ecabc4a37969a2b7cc370",
			 *       "6683abde331c041f32c07aee"
			 *     ]
			 */
			categories: string[]
			/**
			 * @description Timestamp when the blog post was created
			 * @example 2024-08-19T17:32:35.362Z
			 */
			createdAt: string
			/**
			 * @description Identifier of the current version of the blog post
			 * @example 66c381b38be80858b9af62b7
			 */
			currentVersion: string
			/**
			 * @description Description of the blog post
			 * @example Description
			 */
			description: string
			/**
			 * @description Alternative text for the blog post image
			 * @example alt
			 */
			imageAltText: string
			/**
			 * @description URL of the image associated with the blog post
			 * @example https://storage.googleapis.com/blog-assets/fACm0Ojm5oC70G3DcFmE/media/66b5aa3b1745b2713a8d033f.jpeg
			 */
			imageUrl: string
			/**
			 * @description Indicates whether the blog post was generated using AI assistance
			 * @example false
			 */
			isAiGenerated: boolean
			/**
			 * @deprecated
			 * @description Deprecated. Use `isAiGenerated` instead. Kept for backwards compatibility.
			 * @example false
			 */
			isAIGenerated: boolean
			/**
			 * @description Identifier of the location associated with the blog post
			 * @example fACm0Ojm5oC70G3DcFmE
			 */
			locationId: string
			/**
			 * @description Timestamp when the blog post was published
			 * @example 2024-08-19T17:14:57.000Z
			 */
			publishedAt: string
			/**
			 * @description Publication status of the blog post
			 * @example PUBLISHED
			 */
			status: string
			/**
			 * @description Array of tags associated with the blog post
			 * @example [
			 *       "Apple",
			 *       "Banana"
			 *     ]
			 */
			tags: string[]
			/**
			 * @description Title of the blog post
			 * @example Banana is good source of energy
			 */
			title: string
			/**
			 * @description Timestamp when the blog post was last updated
			 * @example 2024-08-19T17:32:36.182Z
			 */
			updatedAt: string
			/**
			 * @description URL slug for the blog post
			 * @example banana-good-energy
			 */
			urlSlug: string
		}
		BlogPostUpdateResponseWrapperDTO: {
			/**
			 * @description Object containing response data of blog post update
			 * @example {
			 *       "_id": "66c381b38be80858b9af62b6",
			 *       "title": "How to grow your agency",
			 *       "status": "PUBLISHED"
			 *     }
			 */
			updatedBlogPost: components['schemas']['BlogPostResponseDTO']
		}
		BlogResponseDTO: {
			/**
			 * @description Unique identifier of the blog
			 * @example lMOzIQZne5m6zQ528sT6
			 */
			_id: string
			/**
			 * @description Name of the blog
			 * @example My blog
			 */
			name: string
		}
		CategoriesResponseDTO: {
			/**
			 * @description Array of categories
			 * @example [
			 *       {
			 *         "_id": "66c381b38be80858b9af62b6",
			 *         "locationId": "ve9EPM428h8vShlRW1KT",
			 *         "label": "Marketing Tips",
			 *         "urlSlug": "marketing-tips"
			 *       }
			 *     ]
			 */
			categories: components['schemas']['BlogCategoryResponseDTO'][]
			/**
			 * @description Total number of categories matching the query, ignoring limit/offset
			 * @example 42
			 */
			count: number
		}
		CreateBlogPostParams: {
			/**
			 * @description Whether the blog post is archived
			 * @example false
			 */
			archived?: boolean
			/**
			 * @description Identifier of the author of the blog post
			 * @example 659ec9634a3796e4e47cc360
			 */
			author?: string
			/**
			 * @description Identifier of the blog site the post belongs to
			 * @example lMOzIQZne5m6zQ528sT6
			 */
			blogId: string
			/**
			 * @description Canonical link override for SEO
			 * @example https://example.com/blog/my-blog-post
			 */
			canonicalLink?: string
			/**
			 * @description Identifiers of categories the blog post belongs to
			 * @example [
			 *       "659ecabc4a37969a2b7cc370"
			 *     ]
			 */
			categories?: string[]
			/**
			 * @description Identifier of the current version of the blog post
			 * @example 66c381b38be80858b9af62b7
			 */
			currentVersion?: string
			/**
			 * @description Short description or excerpt for the blog post
			 * @example A practical guide to inbound marketing in 2026.
			 */
			description?: string
			/**
			 * @description Alt text for the cover image
			 * @example A laptop on a desk
			 */
			imageAltText?: string
			/**
			 * @description Cover image URL for the blog post
			 * @example https://storage.googleapis.com/blog-assets/posts/cover.png
			 */
			imageUrl?: string
			/**
			 * @description Identifier of the import record this post was created from
			 * @example 64a1b2c3d4e5f6a7b8c9d0e1
			 */
			importId?: string
			/**
			 * @description Sub-account (location) identifier the blog post belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Metadata about actors that performed lifecycle actions on the post
			 * @example {
			 *       "updatedBy": "user_abc123",
			 *       "publishedBy": "user_abc123"
			 *     }
			 */
			metaData?: Record<string, never>
			/**
			 * @description Timestamp when the post was (or will be) published
			 * @example 2026-05-13T17:14:57.000Z
			 */
			publishedAt?: string
			/**
			 * @description Full HTML body of the blog post
			 * @example <h1>Hello</h1><p>This is my post.</p>
			 */
			rawHTML: string
			/**
			 * @description Estimated read time of the blog post, in minutes
			 * @example 6
			 */
			readTimeInMinutes?: number
			/**
			 * Format: date-time
			 * @description Timestamp when the post is scheduled to publish. Required when status is SCHEDULED; must be at least 10 minutes in the future
			 * @example 2026-06-01T09:00:00.000Z
			 */
			scheduledAt?: string
			/**
			 * @description Publication status of the blog post
			 * @example DRAFT
			 * @enum {string}
			 */
			status: 'DRAFT' | 'PUBLISHED' | 'SCHEDULED' | 'ARCHIVED' | 'DELETED'
			/**
			 * @description Tags applied to the blog post
			 * @example [
			 *       "marketing",
			 *       "seo"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Title of the blog post
			 * @example My Blog Post
			 */
			title?: string
			/**
			 * @description Post type marker (e.g., "preview")
			 * @example preview
			 */
			type?: string
			/**
			 * @description URL-safe slug used in the blog post path
			 * @example my-blog-post
			 */
			urlSlug?: string
			/**
			 * @description Total word count of the blog post body
			 * @example 1200
			 */
			wordCount?: number
		}
		NotFoundDTO: {
			/**
			 * @description Error type identifier
			 * @example The requested resource was not found
			 */
			error?: string
			/**
			 * @description Error message describing the not found failure
			 * @example Not Found
			 */
			message?: string
			/**
			 * @description HTTP status code for not found
			 * @example 404
			 */
			statusCode?: number
		}
		Social: {
			/**
			 * @description Type of social platform
			 * @example twitter
			 */
			type: string
			/**
			 * @description URL of the social profile
			 * @example https://twitter.com/example
			 */
			url: string
		}
		UnauthorizedDTO: {
			/** @example Unauthorized */
			error?: string
			/** @example Invalid token: access token is invalid */
			message?: string
			/** @example 401 */
			statusCode?: number
		}
		UnprocessableDTO: {
			/** @example Unprocessable Entity */
			error?: string
			/**
			 * @example [
			 *       "Unprocessable Entity"
			 *     ]
			 */
			message?: string[]
			/** @example 422 */
			statusCode?: number
		}
		UpdateBlogPostParams: {
			/**
			 * @description Whether the blog post is archived
			 * @example false
			 */
			archived?: boolean
			/**
			 * @description Assist-mode configuration captured at the time of generation
			 * @example {
			 *       "topic": "How to improve customer engagement using AI",
			 *       "wordLimit": "1000-1500",
			 *       "tone": "professional"
			 *     }
			 */
			assistModeData?: Record<string, never>
			/**
			 * @description Identifier of the author of the blog post
			 * @example 659ec9634a3796e4e47cc360
			 */
			author?: string
			/**
			 * @description Identifier of the blog site the post belongs to
			 * @example lMOzIQZne5m6zQ528sT6
			 */
			blogId: string
			/**
			 * @description Canonical link override for SEO
			 * @example https://example.com/blog/my-blog-post
			 */
			canonicalLink?: string
			/**
			 * @description Identifiers of categories the blog post belongs to
			 * @example [
			 *       "659ecabc4a37969a2b7cc370"
			 *     ]
			 */
			categories?: string[]
			/**
			 * @description Storage path of the conversation history for AI-assisted edits
			 * @example conversations/blog/64a1b2c3d4e5f6a7b8c9d0e1.json
			 */
			conversationHistoryPath?: string
			/**
			 * @description Identifier of the current version of the blog post
			 * @example 66c381b38be80858b9af62b7
			 */
			currentVersion?: string
			/**
			 * @description Short description or excerpt for the blog post
			 * @example A practical guide to inbound marketing in 2026.
			 */
			description?: string
			/**
			 * @description External fonts referenced by the blog post body
			 * @example [
			 *       "Inter",
			 *       "Merriweather"
			 *     ]
			 */
			externalFonts?: string[]
			/**
			 * @description Alt text for the cover image
			 * @example A laptop on a desk
			 */
			imageAltText?: string
			/**
			 * @description Cover image URL for the blog post
			 * @example https://storage.googleapis.com/blog-assets/posts/cover.png
			 */
			imageUrl?: string
			/**
			 * @description Identifier of the import record this post was created from
			 * @example 64a1b2c3d4e5f6a7b8c9d0e1
			 */
			importId?: string
			/**
			 * @description Whether the blog post was generated using AI assistance
			 * @example false
			 */
			isAiGenerated?: boolean
			/**
			 * @deprecated
			 * @description Deprecated. Use `isAiGenerated` instead. Kept for backwards compatibility.
			 * @example false
			 */
			isAIGenerated?: boolean
			/**
			 * @description Whether this update is an automatic save from the editor
			 * @example false
			 */
			isAutoSave?: boolean
			/**
			 * @description Sub-account (location) identifier the blog post belongs to
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description Metadata about actors that performed lifecycle actions on the post
			 * @example {
			 *       "updatedBy": "user_abc123",
			 *       "publishedBy": "user_abc123"
			 *     }
			 */
			metaData?: Record<string, never>
			/**
			 * @description External identifier when the post was imported from another system
			 * @example wp-post-42
			 */
			originId?: string
			/**
			 * @description Timestamp when the post was (or will be) published
			 * @example 2026-05-13T17:14:57.000Z
			 */
			publishedAt?: string
			/**
			 * @description Full HTML body of the blog post
			 * @example <h1>Hello</h1><p>This is my post.</p>
			 */
			rawHTML: string
			/**
			 * @description Estimated read time of the blog post, in minutes
			 * @example 6
			 */
			readTimeInMinutes?: number
			/**
			 * Format: date-time
			 * @description Timestamp when the post is scheduled to publish. Required when status is SCHEDULED; must be at least 10 minutes in the future
			 * @example 2026-06-01T09:00:00.000Z
			 */
			scheduledAt?: string
			/**
			 * @description Publication status of the blog post
			 * @example DRAFT
			 * @enum {string}
			 */
			status: 'DRAFT' | 'PUBLISHED' | 'SCHEDULED' | 'ARCHIVED' | 'DELETED'
			/**
			 * @description Tags applied to the blog post
			 * @example [
			 *       "marketing",
			 *       "seo"
			 *     ]
			 */
			tags?: string[]
			/**
			 * @description Title of the blog post
			 * @example My Blog Post
			 */
			title?: string
			/**
			 * @description Table-of-contents style preference for the post
			 * @example sidebar
			 */
			tocStyle?: string
			/**
			 * @description Post type marker (e.g., "preview")
			 * @example preview
			 */
			type?: string
			/**
			 * @description URL-safe slug used in the blog post path
			 * @example my-blog-post
			 */
			urlSlug?: string
			/**
			 * @description Total word count of the blog post body
			 * @example 1200
			 */
			wordCount?: number
		}
		UrlSlugCheckResponseDTO: {
			/**
			 * @description Indicates whether the url slug exists or not
			 * @example false
			 */
			exists: boolean
		}
	}
	responses: never
	parameters: never
	requestBodies: never
	headers: never
	pathItems: never
}
export type $defs = Record<string, never>
export interface operations {
	'get-all-blog-authors-by-location': {
		parameters: {
			query: {
				/** @description Maximum number of authors to return (0-50) */
				limit: number
				/** @description Sub-account (location) identifier the author belongs to */
				locationId: string
				/** @description Number of authors to skip before returning results */
				offset: number
				/** @description Free-text search across author name and description */
				searchTerm?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['AuthorsResponseDTO']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnprocessableDTO']
				}
			}
		}
	}
	'get-all-categories-by-location': {
		parameters: {
			query: {
				/** @description Maximum number of categories to return (0-50) */
				limit: number
				/** @description Sub-account (location) identifier the category belongs to */
				locationId: string
				/** @description Number of categories to skip before returning results */
				offset: number
				/** @description Free-text search across category label and description */
				searchTerm?: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CategoriesResponseDTO']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnprocessableDTO']
				}
			}
		}
	}
	'create-blog-post': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateBlogPostParams']
			}
		}
		responses: {
			/** @description Blog post created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BlogPostCreateResponseWrapperDTO']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Not Found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnprocessableDTO']
				}
			}
		}
	}
	'update-blog-post': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Identifier of the blog post to fetch */
				postId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateBlogPostParams']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BlogPostUpdateResponseWrapperDTO']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Not Found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnprocessableDTO']
				}
			}
		}
	}
	'get-blog-post': {
		parameters: {
			query: {
				/** @description Identifier of the blog site whose posts are being listed */
				blogId: string
				/** @description Maximum number of records to return (0-50) */
				limit: number
				/** @description Sub-account (location) identifier whose posts are being listed */
				locationId: string
				/** @description Number of records to skip for pagination */
				offset: number
				/** @description Free-text search across post title, description, url slug and category name */
				searchTerm?: string
				/** @description Filter by publication status */
				status?:
					| 'ALL'
					| 'DRAFT'
					| 'PUBLISHED'
					| 'SCHEDULED'
					| 'SCHEDULE_FAILED'
					| 'ARCHIVED'
					| 'DELETED'
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BlogPostGetResponseWrapperDTO']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Not Found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
				}
			}
		}
	}
	'get-blog-post-by-id': {
		parameters: {
			query: {
				/** @description Sub-account (location) identifier */
				locationId: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Identifier of the blog post to fetch */
				postId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BlogPostByIdResponseWrapperDTO']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Not Found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnprocessableDTO']
				}
			}
		}
	}
	'check-url-slug-exists': {
		parameters: {
			query: {
				/** @description Sub-account (location) identifier the slug is being checked under */
				locationId: string
				/** @description Identifier of the existing post to exclude from the uniqueness check */
				postId?: string
				/** @description URL slug to check for uniqueness */
				urlSlug: string
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UrlSlugCheckResponseDTO']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Not Found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['NotFoundDTO']
				}
			}
			/** @description Unprocessable Entity */
			422: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnprocessableDTO']
				}
			}
		}
	}
	'get-blogs': {
		parameters: {
			query: {
				/** @description Maximum number of records to return */
				limit?: number
				/** @description Sub-account (location) identifier whose blog sites are being listed */
				locationId: string
				/** @description Free-text search across blog site name and description */
				searchTerm?: string
				/** @description Number of records to skip for pagination */
				skip?: number
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BlogGetResponseWrapperDTO']
				}
			}
			/** @description Bad Request */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description Unauthorized */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
		}
	}
}
