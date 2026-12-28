export interface paths {
	'/knowledge-bases/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all knowledge bases for a location by location Id (paginated)
		 * @description Lists knowledge bases for a sub-account (location), with optional name search and cursor pagination.
		 *     WHEN TO USE: use this when you need to see which knowledge bases exist; use getKnowledgeBaseById for one; use createKnowledgeBase to add one.
		 *     RETURNS: a page of knowledge bases, activeCount, hasMore, and lastKnowledgeBaseId for the next page.
		 */
		get: operations['listAllKnowledgeBasesPaginated']
		put?: never
		/**
		 * Create a new knowledge base (max 15 knowledge bases per location)
		 * @description Creates a new knowledge base for a location (maximum 15 per location).
		 *     WHEN TO USE: use this when you need to add a brand-new knowledge source; use updateKnowledgeBase to rename one; use create (FAQs) or trainDiscoveredUrls to add content.
		 *     RETURNS: success and the created knowledge base, including its server-assigned id.
		 */
		post: operations['createKnowledgeBase']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/knowledge-bases/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update a knowledge base
		 * @description Updates the name and/or description of an existing knowledge base.
		 *     WHEN TO USE: use this when you need to rename or re-describe a knowledge base; use createKnowledgeBase to add one; use deleteKnowledgeBase to remove one.
		 *     RETURNS: whether the update succeeded.
		 */
		put: operations['updateKnowledgeBase']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/knowledge-bases/{knowledgeBaseId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get knowledge base by ID
		 * @description Retrieves one knowledge base by id, including name, metadata, and timestamps.
		 *     WHEN TO USE: use this when you need to inspect a single knowledge base; use listAllKnowledgeBasesPaginated to browse; use updateKnowledgeBase to rename it.
		 *     RETURNS: success and the knowledge base record.
		 */
		get: operations['getKnowledgeBaseById']
		put?: never
		post?: never
		/**
		 * Delete a knowledge base
		 * @description Permanently deletes a knowledge base and its associated trained content.
		 *     WHEN TO USE: use this when the whole knowledge source is no longer needed; use deleteTrainedUrlsForKnowledgeBase or delete (FAQ) to remove only some content.
		 *     RETURNS: whether the delete succeeded.
		 */
		delete: operations['deleteKnowledgeBase']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/knowledge-bases/crawler': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all trained page links by knowledge base
		 * @description Lists discovered and trained website pages for a knowledge base, with pagination and optional URL filter.
		 *     WHEN TO USE: use this when you need to inspect crawled pages; use discoverWebsite to find new pages; use deleteTrainedUrlsForKnowledgeBase to remove pages the AI should stop using.
		 *     RETURNS: a paginated list of crawled URLs with status, title, and identifiers.
		 */
		get: operations['getAllWebsiteUrlsDataByKnowledgeBase']
		put?: never
		/**
		 * Start crawling and discover pages for training
		 * @description Starts a website crawl that discovers pages for later AI training.
		 *     WHEN TO USE: use this when you need to scan a site before training; use trainDiscoveredUrls to ingest selected pages; use getCrawlingStatusForLatestOperation to poll progress.
		 *     RETURNS: the discovery operation id, current status, and the URL being crawled.
		 */
		post: operations['discoverWebsite']
		/**
		 * Delete trained pages
		 * @description Removes trained website pages from a knowledge base so the AI no longer references them.
		 *     WHEN TO USE: use this when you need to drop specific or all trained URLs; use trainDiscoveredUrls to add pages; use getAllWebsiteUrlsDataByKnowledgeBase to list what is trained.
		 *     RETURNS: whether the delete succeeded.
		 */
		delete: operations['deleteTrainedUrlsForKnowledgeBase']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/knowledge-bases/crawler/sitemap-preview': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Preview Sitemap URLs
		 * @description Returns a paginated, searchable list of sitemap URLs without starting a crawl.
		 *     WHEN TO USE: use this when you need to preview sitemap URLs before a crawl; use discoverWebsite to start discovery; use trainDiscoveredUrls after pages are found.
		 *     RETURNS: a paginated list of sitemap URLs.
		 */
		post: operations['getSitemapPreview']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/knowledge-bases/crawler/status': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get crawling status for the latest operation
		 * @description Fetches crawl/train progress for a specific operation, or the latest operation when operationId is omitted.
		 *     WHEN TO USE: use this when you need to poll a discoverWebsite or trainDiscoveredUrls run; do not use it to start a crawl or train pages.
		 *     RETURNS: aggregated counts by status plus detailed operation information.
		 */
		get: operations['getCrawlingStatusForLatestOperation']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/knowledge-bases/crawler/train': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Train discovered website pages and ingest into the knowledge base
		 * @description Queues selected discovered pages so the AI ingests their content into the knowledge base.
		 *     WHEN TO USE: use this when discoverWebsite has already found pages; use discoverWebsite to crawl first; use deleteTrainedUrlsForKnowledgeBase to untrain pages.
		 *     RETURNS: whether training was queued, a status message, and the URL ids that were accepted.
		 */
		post: operations['trainDiscoveredUrls']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/knowledge-bases/faqs': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all FAQs by knowledge base with pagination support
		 * @description Retrieves Q&A entries for a knowledge base, with cursor or offset pagination and optional question search.
		 *     WHEN TO USE: use this when you need to list existing FAQs; use create to add one; use update or delete to change or remove a single FAQ.
		 *     RETURNS: the FAQ list, total count, lastFaqId for the next page, and whether more results exist.
		 */
		get: operations['list']
		put?: never
		/**
		 * Create a new FAQ inside knowledge base
		 * @description Creates a new question-and-answer entry in a knowledge base.
		 *     WHEN TO USE: use this when you need to add a brand-new FAQ; use update to change an existing one; use list to see current FAQs.
		 *     RETURNS: success and the created FAQ, including its server-assigned id.
		 */
		post: operations['create']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/knowledge-bases/faqs/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update an existing knowledge base FAQ
		 * @description Updates the question and/or answer of an existing FAQ.
		 *     WHEN TO USE: use this when you need to change wording on a FAQ you already have; use create to add a new FAQ; use delete to remove one.
		 *     RETURNS: whether the update succeeded.
		 */
		put: operations['update']
		post?: never
		/**
		 * Delete an existing knowledge base FAQ
		 * @description Permanently deletes one FAQ from a knowledge base.
		 *     WHEN TO USE: use this when a canned answer is outdated; use update to revise it instead; use list to find the FAQ id.
		 *     RETURNS: whether the delete succeeded.
		 */
		delete: operations['delete']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/knowledge-bases/files': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get all files by knowledge base
		 * @description Lists files uploaded to a knowledge base, with optional pagination and name search.
		 *     WHEN TO USE: use this when you need to see uploaded documents; use uploadFile to add a file; use getFileById for one file; use deleteFile to remove one.
		 *     RETURNS: the file list for the knowledge base.
		 */
		get: operations['getFilesByKnowledgeBasePublic']
		put?: never
		/**
		 * Uploads a file to knowledge base (max file size: 10MB)
		 * @description Uploads a PDF, DOC, or DOCX file (max 10MB) into a knowledge base for training.
		 *     WHEN TO USE: use this when you need to add a document source; use getFilesByKnowledgeBasePublic to list uploads; use deleteFile to remove a file. Do not use this for website pages — use discoverWebsite / trainDiscoveredUrls.
		 *     RETURNS: success and the uploaded file url, fileId, and folder path.
		 */
		post: operations['uploadFile']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/knowledge-bases/files/{fileId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get file by id
		 * @description Retrieves one uploaded file by id for the authenticated location.
		 *     WHEN TO USE: use this when you need to inspect a single file; use getFilesByKnowledgeBasePublic to list files; use deleteFile to remove it.
		 *     RETURNS: uploaded file details for that file id.
		 */
		get: operations['getFileById']
		put?: never
		post?: never
		/**
		 * Delete a file from knowledge base
		 * @description Deletes one uploaded file from the authenticated location so the AI no longer uses it.
		 *     WHEN TO USE: use this when you need to remove a document; use getFilesByKnowledgeBasePublic to find the file id; use deleteTrainedUrlsForKnowledgeBase for crawled pages instead.
		 *     RETURNS: whether the delete succeeded.
		 */
		delete: operations['deleteFile']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
}
export type webhooks = Record<string, never>
export interface components {
	schemas: {
		AddFaqDTO: {
			/**
			 * @description faq answer as a string
			 * @example The capital of France is Paris.
			 */
			answer: string
			/**
			 * @description knowledge base ID as string
			 * @example 710KoEzy793Fxubft0bc
			 */
			knowledgeBaseId: string
			/**
			 * @description location ID as string
			 * @example HqDZpF8GH3qvgJTmKCoL
			 */
			locationId: string
			/**
			 * @description faq question as a string
			 * @example What is the capital of France?
			 */
			question: string
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		BulkDeleteUrlsRequestBodyDTO: {
			/**
			 * @description delete all flag
			 * @example false
			 */
			deleteAll: boolean
			/**
			 * @description URL IDs to exclude from a deleteAll operation (select-all-minus-some flow)
			 * @example [
			 *       "689268c7a64d801ef7bb44aa"
			 *     ]
			 */
			excludeUrlIds?: string[]
			/**
			 * @description Knowledge base ID as string (optional)
			 * @example I1rITlYLJofFosIqC4Np
			 */
			knowledgeBaseId?: string
			/**
			 * @description Location ID as string
			 * @example qIyivCmsuEOSnyoFYEej
			 */
			locationId: string
			/**
			 * @description Substring filter (case-insensitive) matched against `url` or `title` to scope deleteAll to filtered rows only. Mirrors the search semantics of the list endpoint.
			 * @example blog
			 */
			search?: string
			/**
			 * @description List of URL ids
			 * @example [
			 *       "689268c7a64d801ef7bb44aa"
			 *     ]
			 */
			urlIds: string[]
		}
		CrawledUrlDTO: {
			/**
			 * @description URL to the stored content file
			 * @example https://storage.googleapis.com/crm-conversations-ai-staging/conversationAI/2025/8/1/locations/qIyivCmsuEOSnyoFYEej/688c739c88c89f21ad30f63e-4IseusbZ3vDXMT8WNw9M.txt
			 */
			content: string
			/**
			 * @description Whether the content was edited by user
			 * @example false
			 */
			contentEditedByUser: boolean
			/**
			 * @description Unique identifier for the URL
			 * @example 688c73a25275c513f5f3a7de
			 */
			id: string
			/**
			 * @description Knowledge base ID this URL belongs to
			 * @example Arc9QRauPKkSuMJO8D0m
			 */
			knowledgeBaseId: string
			/**
			 * @description Location ID associated with this URL
			 * @example qIyivCmsuEOSnyoFYEej
			 */
			locationId: string
			/**
			 * @description Current processing status of the URL
			 * @example Successful
			 * @enum {string}
			 */
			status:
				| 'Pending'
				| 'Processing'
				| 'Successful'
				| 'Failed'
				| 'Existing'
				| 'Restricted'
				| 'Cancelled'
				| 'Aborted'
				| 'Training'
			/**
			 * @description Title of the webpage
			 * @example MDN Blog
			 */
			title: string
			/**
			 * @description Last updated timestamp
			 * @example 2025-08-01T07:58:29.858Z
			 */
			updatedAt: string
			/**
			 * @description The actual URL that was crawled
			 * @example https://developer.mozilla.org/en-US/blog
			 */
			url: string
		}
		CrawlingAggregateDTO: {
			/**
			 * @description Array of records for this status
			 * @example [
			 *       {
			 *         "url": "https://developer.mozilla.org/en-US/blog/rss.xml",
			 *         "id": "688e41118a188704914d13c0"
			 *       }
			 *     ]
			 */
			records: components['schemas']['CrawlingRecordDTO'][]
		}
		CrawlingRecordDTO: {
			/**
			 * @description Error details (supports both structured and legacy formats)
			 * @example {}
			 */
			error?: Record<string, never>
			/**
			 * @description Unique record identifier
			 * @example 688e41118a188704914d13c0
			 */
			id: string
			/**
			 * @description Page title (for successful/pending records)
			 * @example JavaScript Temporal is coming | MDN Blog
			 */
			title?: string
			/**
			 * @description URL being crawled
			 * @example https://developer.mozilla.org/en-US/blog/rss.xml
			 */
			url: string
		}
		CrawlingStatusResponseDTO: {
			/**
			 * @description Aggregated crawling results by status
			 * @example [
			 *       {
			 *         "_id": "Failed",
			 *         "records": [
			 *           {
			 *             "url": "https://developer.mozilla.org/en-US/blog/rss.xml",
			 *             "id": "688e41118a188704914d13c0"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			aggregate: components['schemas']['CrawlingAggregateDTO'][]
			/**
			 * @description Detailed operation information
			 * @example {}
			 */
			operationDetails: components['schemas']['OperationDetailsDTO']
		}
		CreateFaqResponseDTO: {
			/**
			 * @description Created FAQ details
			 * @example {}
			 */
			faq: components['schemas']['FaqResponseDTO']
			/**
			 * @description Success status of the operation
			 * @example true
			 */
			success: boolean
		}
		CreateFileResponseDataDTO: {
			/**
			 * @description file id of the uploaded file
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			fileId: string
			/**
			 * @description folder path of the uploaded file
			 * @example locations/ocQHyuzHvysMo5N5VsXc
			 */
			folderPath: string
			/**
			 * @description url of the uploaded file
			 * @example https://storage.googleapis.com/bucket/locations/abc123/file.pdf
			 */
			url: string
		}
		CreateFileResponseDTO: {
			/**
			 * @description details of the uploaded file
			 * @example {
			 *       "url": "https://storage.googleapis.com/bucket/locations/abc123/file.pdf",
			 *       "fileId": "ocQHyuzHvysMo5N5VsXc",
			 *       "folderPath": "locations/ocQHyuzHvysMo5N5VsXc"
			 *     }
			 */
			data: components['schemas']['CreateFileResponseDataDTO']
			/**
			 * @description success
			 * @example true
			 */
			success: boolean
		}
		CreateKnowledgeBaseDTO: {
			/**
			 * @description Optional description of the knowledge base
			 * @example A knowledge base for customer support FAQs
			 */
			description?: string
			/**
			 * @description The location ID this knowledge base belongs to
			 * @example qIyivCmsuEOSnyoFYEej
			 */
			locationId: string
			/**
			 * @description Name of the knowledge base
			 * @example My Knowledge Base
			 */
			name: string
		}
		CreateKnowledgeBaseResponseDTO: {
			/**
			 * @description Created knowledge base details
			 * @example {}
			 */
			data: components['schemas']['KnowledgeBaseDataDTO']
			/**
			 * @description Success status of the operation
			 * @example true
			 */
			success: boolean
		}
		DeleteFaqResponseDTO: {
			/**
			 * @description Success status of the delete operation
			 * @example true
			 */
			success: boolean
		}
		DeleteFileResponseDTO: {
			/**
			 * @description success
			 * @example true
			 */
			success: boolean
		}
		DeleteKnowledgeBaseResponseDTO: {
			/**
			 * @description Indicates if the delete operation was successful
			 * @example true
			 */
			success: boolean
		}
		DeleteWebsiteUrlResponseDTO: {
			/**
			 * @description Number of URLs deleted
			 * @example 2
			 */
			deletedCount: number
			/**
			 * @description Success message
			 * @example URLs deleted successfully
			 */
			message: string
			/**
			 * @description Indicates if the operation was successful
			 * @example true
			 */
			success: boolean
		}
		DiscoverWebsiteRequestDTO: {
			/**
			 * @description Automatically train the discovered URLs after crawling
			 * @example false
			 */
			autoTrain?: boolean
			/**
			 * @description knowledge base ID as string
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			knowledgeBaseId: string
			/**
			 * @description Location ID as string
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			locationId: string
			/**
			 * @description Mode as string
			 * @example Exact
			 * @enum {string}
			 */
			option: 'Exact' | 'Path' | 'Domain'
			/**
			 * @description Pre-selected URLs from sitemap preview — when provided, only these URLs are crawled
			 * @example [
			 *       "https://example.com/page-1",
			 *       "https://example.com/page-2"
			 *     ]
			 */
			preSelectedUrls?: string[]
			/**
			 * @description Website URL as string
			 * @example https://kubernetes.io/tDtDnQdgm2LXpyiqYvZ6
			 */
			url: string
		}
		DiscoverWebsiteResponseDTO: {
			/**
			 * @description Operation ID for tracking the discovery process
			 * @example op_abc123xyz
			 */
			operationId: string
			/**
			 * @description Current status of the website discovery operation
			 * @example Processing
			 * @enum {string}
			 */
			readonly status:
				| 'Pending'
				| 'Processing'
				| 'Successful'
				| 'Failed'
				| 'Existing'
				| 'Restricted'
				| 'Cancelled'
				| 'Aborted'
				| 'Training'
			/**
			 * @description The URL being discovered/crawled
			 * @example https://example.com
			 */
			url: string
		}
		FaqResponseDTO: {
			/**
			 * @description FAQ answer
			 * @example 3
			 */
			answer: string
			/**
			 * @description Date when FAQ was created
			 * @example 2025-08-02T19:47:57.243Z
			 */
			createdAt: string
			/**
			 * @description Whether the FAQ is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description FAQ ID as string
			 * @example 3rzeElC1FOVY91veVBkp
			 */
			id: string
			/**
			 * @description Knowledge base ID
			 * @example I1rITlYLJofFosIqC4Np
			 */
			knowledgeBaseId: string
			/**
			 * @description Location ID
			 * @example qIyivCmsuEOSnyoFYEej
			 */
			locationId: string
			/**
			 * @description FAQ question
			 * @example What is 1+2?
			 */
			question: string
			/**
			 * @description FAQ question in lowercase
			 * @example what is 1+2?
			 */
			questionLowerCase: string
			/**
			 * @description Trained URL ID
			 * @example 688e6b6d8a1887e6d94d1475
			 */
			trainedUrlId: string
			/**
			 * @description Date when FAQ was last updated
			 * @example 2025-08-02T19:47:57.243Z
			 */
			updatedAt: string
		}
		FileDetailsDTO: {
			/**
			 * @description File creation timestamp
			 * @example 2025-08-25T11:44:29.904Z
			 */
			createdAt: string
			/**
			 * @description Whether the file is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description OAuth connection ID used for the Google Drive import
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			driveConnectionId?: string
			/**
			 * @description Google Drive file ID (present for GOOGLE_DRIVE imports)
			 * @example 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms
			 */
			driveFileId?: string
			/**
			 * @description File encoding
			 * @example 7bit
			 */
			encoding: string
			/**
			 * @description File unique identifier
			 * @example iX0Ybt39yeZ7oEphewiM
			 */
			id: string
			/**
			 * @description Source of the file import
			 * @example LOCAL
			 * @enum {string}
			 */
			importedFrom?: 'LOCAL' | 'GOOGLE_DRIVE'
			/**
			 * @description Knowledge base identifier
			 * @example byP7JUyYiHC2EdbpSpdB
			 */
			knowledgeBaseId: string
			/**
			 * @description Location identifier
			 * @example qIyivCmsuEOSnyoFYEej
			 */
			locationId: string
			/**
			 * @description MIME type of the file
			 * @example application/vnd.openxmlformats-officedocument.wordprocessingml.document
			 */
			mimeType: string
			/**
			 * @description Original file name
			 * @example test.docx
			 */
			name: string
			/**
			 * @description File size in bytes
			 * @example 6471
			 */
			size: number
			/**
			 * @description File processing status
			 * @example PROCESSED
			 * @enum {string}
			 */
			status:
				| 'UPLOADED'
				| 'DELETED'
				| 'PROCESSING'
				| 'CHUNKING'
				| 'PROCESSED'
				| 'FAILED'
				| 'ABORTED'
				| 'EXTRACTING_CONTENT'
			/**
			 * @description File last update timestamp
			 * @example 2025-08-25T11:46:36.238Z
			 */
			updatedAt: string
		}
		GetAllFilesResponseDTO: {
			/**
			 * @description data
			 * @example {
			 *       "files": [],
			 *       "count": 0
			 *     }
			 */
			data: {
				/**
				 * @description Total number of files matching the query
				 * @example 0
				 */
				count?: number
				/**
				 * @description Uploaded files for the knowledge base
				 * @example []
				 */
				files?: components['schemas']['FileDetailsDTO'][]
			}
			/**
			 * @description success
			 * @example true
			 */
			success: boolean
		}
		GetAllKnowledgeBasesPaginatedDataDTO: {
			/**
			 * @description Total count of all active knowledge bases
			 * @example 16
			 */
			activeCount: number
			/**
			 * @description Whether there are more knowledge bases available
			 * @example true
			 */
			hasMore: boolean
			/**
			 * @description Array of knowledge bases
			 * @example [
			 *       {
			 *         "id": "ZwTB8S0yo0FIBY6OPZTD",
			 *         "name": "My Knowledge Base",
			 *         "createdAt": "2025-08-02T20:26:57.057Z"
			 *       }
			 *     ]
			 */
			knowledgeBases: components['schemas']['KnowledgeBaseListItemDTO'][]
			/**
			 * @description ID of the last knowledge base in this page (use for next page request)
			 * @example ZwTB8S0yo0FIBY6OPZTD
			 */
			lastKnowledgeBaseId?: string
		}
		GetAllKnowledgeBasesPaginatedResponseDTO: {
			/**
			 * @description Paginated knowledge bases data
			 * @example {}
			 */
			data: components['schemas']['GetAllKnowledgeBasesPaginatedDataDTO']
			/**
			 * @description Success status of the operation
			 * @example true
			 */
			success: boolean
		}
		GetAllUrlsByKnowledgeBaseResponseDTO: {
			/**
			 * @description Total count of URLs in the knowledge base
			 * @example 64
			 */
			count: number
			/**
			 * @description Array of crawled URLs with their details
			 * @example [
			 *       {
			 *         "id": "688c73a25275c513f5f3a7de",
			 *         "url": "https://developer.mozilla.org/en-US/blog",
			 *         "title": "MDN Blog",
			 *         "status": "Successful",
			 *         "locationId": "qIyivCmsuEOSnyoFYEej",
			 *         "knowledgeBaseId": "Arc9QRauPKkSuMJO8D0m",
			 *         "content": "https://storage.googleapis.com/example.txt",
			 *         "contentEditedByUser": false,
			 *         "updatedAt": "2025-08-01T07:58:29.858Z"
			 *       }
			 *     ]
			 */
			urls: components['schemas']['CrawledUrlDTO'][]
		}
		GetFileByIdResponseDTO: {
			/**
			 * @description data
			 * @example {
			 *       "id": "iX0Ybt39yeZ7oEphewiM",
			 *       "name": "test.docx",
			 *       "locationId": "qIyivCmsuEOSnyoFYEej",
			 *       "knowledgeBaseId": "byP7JUyYiHC2EdbpSpdB",
			 *       "size": 6471,
			 *       "mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
			 *       "encoding": "7bit",
			 *       "status": "PROCESSED",
			 *       "deleted": false,
			 *       "createdAt": "2025-08-25T11:44:29.904Z",
			 *       "updatedAt": "2025-08-25T11:46:36.238Z"
			 *     }
			 */
			data: components['schemas']['FileDetailsDTO']
			/**
			 * @description success
			 * @example true
			 */
			success: boolean
		}
		GetKnowledgeBaseByIdDataDTO: {
			/**
			 * @description Date when knowledge base was created
			 * @example 2025-08-01T07:50:41.244Z
			 */
			createdAt: string
			/**
			 * @description Whether the knowledge base is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Description of the knowledge base
			 * @example This is a knowledge base for bot training
			 */
			description?: string
			/**
			 * @description Knowledge base ID
			 * @example Arc9QRauPKkSuMJO8D0m
			 */
			id: string
			/**
			 * @description Whether the knowledge base is default or not
			 * @example false
			 */
			isDefault?: boolean
			/**
			 * @description Knowledge base metadata with content counts
			 * @example {}
			 */
			readonly kbMetadata: components['schemas']['KnowledgeBaseMetadataDTO']
			/**
			 * @description Location ID
			 * @example qIyivCmsuEOSnyoFYEej
			 */
			locationId: string
			/**
			 * @description Knowledge base name
			 * @example KB for Bot Training
			 */
			name: string
			/**
			 * @description Knowledge base name in lowercase
			 * @example kb for bot training
			 */
			nameLowerCase: string
			/**
			 * @description Date when knowledge base was last updated
			 * @example 2025-08-01T10:05:58.694Z
			 */
			updatedAt: string
		}
		GetKnowledgeBaseByIdResponseDTO: {
			/**
			 * @description Knowledge base details
			 * @example {}
			 */
			data: components['schemas']['GetKnowledgeBaseByIdDataDTO']
			/**
			 * @description Success status of the operation
			 * @example true
			 */
			success: boolean
		}
		InternalServerErrorDTO: {
			/**
			 * @description Error message
			 * @example Internal Server Error
			 */
			message?: string
			/**
			 * @description HTTP status code
			 * @example 500
			 */
			statusCode?: number
		}
		KnowledgeBaseDataDTO: {
			/**
			 * @description Date when knowledge base was created
			 * @example 2025-08-02T20:26:57.057Z
			 */
			createdAt: string
			/**
			 * @description Whether the knowledge base is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Knowledge base ID
			 * @example ZwTB8S0yo0FIBY6OPZTD
			 */
			id: string
			/**
			 * @description Knowledge base metadata
			 * @example {}
			 */
			readonly kbMetadata: Record<string, never>
			/**
			 * @description Location ID
			 * @example qIyivCmsuEOSnyoFYEej
			 */
			locationId: string
			/**
			 * @description Knowledge base name
			 * @example KB for Bot Training
			 */
			name: string
			/**
			 * @description Knowledge base name in lowercase
			 * @example kb for bot training
			 */
			nameLowerCase: string
			/**
			 * @description Date when knowledge base was last updated
			 * @example 2025-08-02T20:26:57.057Z
			 */
			updatedAt: string
		}
		KnowledgeBaseFileUploadRequestDTO: {
			/**
			 * @description knowledge base id
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			knowledgeBaseId: string
			/**
			 * @description location id
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			locationId?: string
		}
		KnowledgeBaseListItemDTO: {
			/**
			 * @description Date when knowledge base was created
			 * @example 2025-08-02T20:26:57.057Z
			 */
			createdAt: string
			/**
			 * @description Knowledge base ID
			 * @example ZwTB8S0yo0FIBY6OPZTD
			 */
			id: string
			/**
			 * @description Knowledge base name
			 * @example bot training kb
			 */
			name: string
			/**
			 * @description Date when knowledge base was last updated
			 * @example 2025-08-02T20:26:57.057Z
			 */
			updatedAt?: string
		}
		KnowledgeBaseMetadataDTO: {
			/**
			 * @description Number of FAQs in the knowledge base
			 * @example 2
			 */
			faqs: number
			/**
			 * @description Number of files in the knowledge base
			 * @example 0
			 */
			files: number
			/**
			 * @description Number of rich text documents in the knowledge base
			 * @example 0
			 */
			richText: number
			/**
			 * @description Number of tables in the knowledge base
			 * @example 0
			 */
			tables: number
			/**
			 * @description Number of URLs in the knowledge base
			 * @example 64
			 */
			urls: number
			/**
			 * @description Number of web searche configs in the knowledge base
			 * @example 0
			 */
			webSearches: number
		}
		ListFaqsResponseDTO: {
			/**
			 * @description Total count of all FAQs in the knowledge base
			 * @example 150
			 */
			count: number
			/**
			 * @description Array of FAQ objects
			 * @example [
			 *       {
			 *         "id": "3rzeElC1FOVY91veVBkp",
			 *         "question": "What is the capital of France?",
			 *         "answer": "The capital of France is Paris.",
			 *         "knowledgeBaseId": "I1rITlYLJofFosIqC4Np",
			 *         "locationId": "qIyivCmsuEOSnyoFYEej",
			 *         "trainedUrlId": "688e6b6d8a1887e6d94d1475",
			 *         "deleted": false,
			 *         "createdAt": "2025-08-02T19:47:57.243Z",
			 *         "updatedAt": "2025-08-02T19:47:57.243Z"
			 *       }
			 *     ]
			 */
			faqs: components['schemas']['FaqResponseDTO'][]
			/**
			 * @description Whether there are more FAQs available
			 * @example true
			 */
			hasMore?: boolean
			/**
			 * @description Last FAQ ID for pagination (use as lastFaqId in next request)
			 * @example 3rzeElC1FOVY91veVBkp
			 */
			lastFaqId?: string
		}
		OperationDetailsDTO: {
			/**
			 * @description Operation creation timestamp
			 * @example 2025-08-02T16:47:08.182Z
			 */
			createdAt: string
			/**
			 * @description Number of URLs discovered
			 * @example 66
			 */
			discoveredUrlsCount: number
			/**
			 * @description Knowledge base ID
			 * @example CCNPhKqSCkTOG8O7dtbq
			 */
			knowledgeBaseId: string
			/**
			 * @description Timestamp of last sync start for automated operations
			 * @example 2026-01-28T10:00:00Z
			 */
			lastSyncStartedAt?: string
			/**
			 * @description Associated location ID
			 * @example nnAzVJqSv6PJ1p6zrhvC
			 */
			locationId: string
			/**
			 * @description Crawling mode used
			 * @example Path
			 * @enum {string}
			 */
			mode: 'Exact' | 'Path' | 'Domain'
			/**
			 * @description Parent operation ID (for automated operations that refresh URLs from Domain/Path crawls)
			 * @example 688e410c8a18870ecf4d13bb
			 */
			parentOperationId?: string
			/**
			 * @description Robots.txt file content
			 * @example User-agent: *
			 *     Sitemap: https://developer.mozilla.org/sitemap.xml
			 *     Disallow: /api/
			 */
			robotsFileData?: string
			/**
			 * @description Number of URLs selected for sitemap training (0 or absent = discovery/link-following mode)
			 * @example 4
			 */
			selectedUrlsCount?: number
			/**
			 * @description Source of the operation (manual, automated, or snapshot)
			 * @example manual
			 * @enum {string}
			 */
			source?: 'manual' | 'automated' | 'snapshot'
			/**
			 * @description Current operation status
			 * @example Pending
			 * @enum {string}
			 */
			status:
				| 'Pending'
				| 'Processing'
				| 'Successful'
				| 'Failed'
				| 'Existing'
				| 'Restricted'
				| 'Cancelled'
				| 'Aborted'
				| 'Training'
			/**
			 * @description Total number of sync attempts for automated operations
			 * @example 5
			 */
			totalSyncAttempts?: number
			/**
			 * @description Number of URLs successfully trained
			 * @example 0
			 */
			trainedUrlsCount: number
			/**
			 * @description Last update timestamp
			 * @example 2025-08-02T16:48:43.635Z
			 */
			updatedAt: string
			/**
			 * @description Base URL being crawled
			 * @example https://developer.mozilla.org/en-US/blog/
			 */
			url: string
		}
		SitemapPreviewRequestDTO: {
			/**
			 * @description Knowledge base ID
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			knowledgeBaseId?: string
			/**
			 * @description Location ID
			 * @example tDtDnQdgm2LXpyiqYvZ6
			 */
			locationId: string
			/**
			 * @description Crawl mode
			 * @example Path
			 * @enum {string}
			 */
			option: 'Exact' | 'Path' | 'Domain'
			/**
			 * @description Page number (1-based)
			 * @example 1
			 */
			page?: number
			/**
			 * @description Number of URLs per page (10–200)
			 * @example 100
			 */
			pageSize?: number
			/**
			 * @description Substring filter applied to URLs
			 * @example /blog
			 */
			search?: string
			/**
			 * @description Website URL to preview sitemap for
			 * @example https://example.com
			 */
			url: string
		}
		SitemapPreviewResponseDTO: {
			/**
			 * @description Whether the raw sitemap URL list was served from preview cache
			 * @example false
			 */
			cached?: boolean
			/**
			 * @description Whether a sitemap was found for the URL
			 * @example true
			 */
			hasSitemap: boolean
			/**
			 * @description Total URLs after Path/Domain mode filtering before search filtering
			 * @example 80
			 */
			modeFilteredTotal?: number
			/**
			 * @description Current page number (1-based)
			 * @example 1
			 */
			page: number
			/**
			 * @description Page size used
			 * @example 100
			 */
			pageSize: number
			/**
			 * @description Machine-readable reason when the preview is empty or degraded
			 * @example NO_SITEMAP
			 * @enum {string}
			 */
			reason?:
				| 'NO_SITEMAP'
				| 'FETCH_FAILED'
				| 'FILTERED_EMPTY'
				| 'SEARCH_EMPTY'
			/**
			 * @description Where the sitemap URL list came from
			 * @example sitemap
			 * @enum {string}
			 */
			source?: 'sitemap' | 'cache'
			/**
			 * @description Total number of URLs after mode-filter and search
			 * @example 42
			 */
			total: number
			/**
			 * @description Total URLs found in the raw sitemap before mode/search filtering
			 * @example 150
			 */
			totalSitemapUrls?: number
			/**
			 * @description Paginated slice of matching URLs
			 * @example [
			 *       "https://example.com/page-1",
			 *       "https://example.com/page-2"
			 *     ]
			 */
			urls: string[]
		}
		TrainDiscoveredUrlsResponseDTO: {
			/**
			 * @description Success message
			 * @example Training queued for 3 URLs
			 */
			message: string
			/**
			 * @description Indicates if the operation was successful
			 * @example true
			 */
			success: boolean
			/**
			 * @description Array of URL IDs that were queued for training
			 * @example [
			 *       "url_123",
			 *       "url_456",
			 *       "url_789"
			 *     ]
			 */
			urlIds: string[]
		}
		TrainSelectedUrlsPublicDTO: {
			/**
			 * @description Knowledge base ID as string
			 * @example RXzAdYGknD2phAoln3Jl
			 */
			knowledgeBaseId: string
			/**
			 * @description Location ID as string
			 * @example jNtgzTfHnLKErAWswvVE
			 */
			locationId: string
			/**
			 * @description Operation ID as string
			 * @example 689267ba9d8d63ea160ee9c7
			 */
			operationId: string
			/**
			 * @description List of URL IDs to train
			 * @example [
			 *       "689267ccb27254d92da17b69"
			 *     ]
			 */
			urlIds: string[]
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
		UpdateFaqBodyDTO: {
			/**
			 * @description faq answer as a string
			 * @example The capital of France is Paris.
			 */
			answer: string
			/**
			 * @description faq question as a string
			 * @example What is the capital of France?
			 */
			question: string
		}
		UpdateFaqResponseDTO: {
			/**
			 * @description Success status of the update operation
			 * @example true
			 */
			success: boolean
		}
		UpdateKnowledgeBaseDTO: {
			/**
			 * @description field to update the description of the knowledge base
			 * @example An updated description for this knowledge base
			 */
			description?: string
			/**
			 * @description field to update the name of the knowledge base
			 * @example My Updated Knowledge Base
			 */
			name?: string
		}
		UpdateKnowledgeBaseResponseDTO: {
			/**
			 * @description Indicates if the update operation was successful
			 * @example true
			 */
			success: boolean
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
	listAllKnowledgeBasesPaginated: {
		parameters: {
			query: {
				/** @description ID of the last knowledge base from the previous page (for pagination) */
				lastKnowledgeBaseId?: string
				/** @description Maximum number of knowledge bases to return */
				limit?: number
				/** @description The location ID to retrieve knowledge bases for */
				locationId: string
				/** @description search query for knowledge base name */
				query?: string
			}
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Paginated knowledge bases retrieved successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetAllKnowledgeBasesPaginatedResponseDTO']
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
	createKnowledgeBase: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateKnowledgeBaseDTO']
			}
		}
		responses: {
			/** @description Knowledge base created successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateKnowledgeBaseResponseDTO']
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
	updateKnowledgeBase: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description The unique identifier of the knowledge base to update */
				id: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateKnowledgeBaseDTO']
			}
		}
		responses: {
			/** @description Knowledge base updated successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdateKnowledgeBaseResponseDTO']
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
	getKnowledgeBaseById: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description The unique identifier of the knowledge base */
				knowledgeBaseId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Knowledge base by ID retrieved successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetKnowledgeBaseByIdResponseDTO']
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
	deleteKnowledgeBase: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description The unique identifier of the knowledge base to delete */
				knowledgeBaseId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Knowledge base deleted successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteKnowledgeBaseResponseDTO']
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
	getAllWebsiteUrlsDataByKnowledgeBase: {
		parameters: {
			query: {
				/** @description knowledge base ID as string */
				knowledgeBaseId: string
				/** @description location ID as string */
				locationId: string
				/** @description Page number */
				page?: number
				/** @description Records per page */
				pageLength?: number
				/** @description query to filter on url links */
				query?: string
			}
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Trained page links retrieved successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetAllUrlsByKnowledgeBaseResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	discoverWebsite: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['DiscoverWebsiteRequestDTO']
			}
		}
		responses: {
			/** @description Crawling and discovery started successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DiscoverWebsiteResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	deleteTrainedUrlsForKnowledgeBase: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['BulkDeleteUrlsRequestBodyDTO']
			}
		}
		responses: {
			/** @description Selected pages deleted successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteWebsiteUrlResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	getSitemapPreview: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['SitemapPreviewRequestDTO']
			}
		}
		responses: {
			/** @description Sitemap preview fetched successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['SitemapPreviewResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	getCrawlingStatusForLatestOperation: {
		parameters: {
			query: {
				/** @description knowledge base id */
				knowledgeBaseId: string
				/** @description Location ID as string */
				locationId: string
				/** @description operation id as string (optional - gets latest if not provided) */
				operationId?: string
			}
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Operation status fetched successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CrawlingStatusResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	trainDiscoveredUrls: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['TrainSelectedUrlsPublicDTO']
			}
		}
		responses: {
			/** @description Pages trained successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['TrainDiscoveredUrlsResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	list: {
		parameters: {
			query: {
				/** @description knowledge base ID as string */
				knowledgeBaseId: string
				/** @description Last FAQ ID for pagination (cursor-based) */
				lastFaqId?: string
				/** @description Limit the number of FAQs returned */
				limit?: number
				/** @description location ID as string */
				locationId: string
				/** @description Number of FAQs to skip (offset-based pagination) */
				offset?: number
				/** @description Search query to filter FAQs by question (case-insensitive contains match) */
				search?: string
			}
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description FAQs retrieved successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ListFaqsResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	create: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['AddFaqDTO']
			}
		}
		responses: {
			/** @description FAQ created successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateFaqResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	update: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description faq ID as string */
				id: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateFaqBodyDTO']
			}
		}
		responses: {
			/** @description FAQ updated successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UpdateFaqResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	delete: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description faq ID as string */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description FAQ deleted successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteFaqResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	getFilesByKnowledgeBasePublic: {
		parameters: {
			query: {
				/** @description knowledge base id */
				knowledgeBaseId: string
				/** @description Last file id, used for pagination */
				lastFileId?: string
				/** @description Maximum number of files to return */
				limit?: number
				/** @description Zero-based offset for search-mode pagination. Ignored when lastFileId is provided. */
				offset?: number
				/** @description Case-insensitive substring to match against the file name. */
				search?: string
			}
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description List of files by knowledge base */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetAllFilesResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	uploadFile: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		/** @description File upload with metadata */
		requestBody: {
			content: {
				'multipart/form-data': components['schemas']['KnowledgeBaseFileUploadRequestDTO']
			}
		}
		responses: {
			/** @description Uploads a file to knowledge base */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateFileResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	getFileById: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description File ID to retrieve */
				fileId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Returns uploaded file details by file id */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetFileByIdResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
	deleteFile: {
		parameters: {
			query?: never
			header: {
				/**
				 * @description API Version
				 * @example 2021-07-28
				 */
				Version: '2021-07-28'
			}
			path: {
				/** @description File ID to delete */
				fileId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Deletes a file from knowledge base */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteFileResponseDTO']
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
			/** @description Internal Server Error */
			500: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['InternalServerErrorDTO']
				}
			}
		}
	}
}
