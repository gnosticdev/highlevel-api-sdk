export interface paths {
	'/calendars/': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Calendars
		 * @description Get all calendars in a location.
		 */
		get: operations['get-calendars']
		put?: never
		/**
		 * Create Calendar
		 * @description Create calendar in a location.
		 */
		post: operations['create-calendar']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/{calendarId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Calendar
		 * @description Get calendar by ID
		 */
		get: operations['get-calendar']
		/**
		 * Update Calendar
		 * @description Update calendar by ID: name, description, duration, slot interval, buffers, minimum notice, booking window, daily limit, seats, auto-confirm, reschedule/cancel, meeting location, booking link (widgetSlug) and team members (hosts). teamMembers replaces the whole list. Collective calendars: every update must include teamMembers, with at least one host isPrimary: true.
		 */
		put: operations['update-calendar']
		post?: never
		/**
		 * Delete Calendar
		 * @description Delete calendar by ID
		 */
		delete: operations['delete-calendar']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/{calendarId}/free-slots': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Free Slots
		 * @description Get free slots for a calendar between a date range. Optionally a consumer can also request free slots in a particular timezone and also for a particular user. The response is keyed by date (YYYY-MM-DD). A date with no free slots (closed, blocked or fully booked) is left out of the response.
		 */
		get: operations['get-slots']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/{calendarId}/notifications': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get notifications
		 * @description Get calendar notifications based on query
		 */
		get: operations['get-event-notification']
		put?: never
		/**
		 * Create notification
		 * @description Create one notification or an array of them for this calendar. A calendar has at most one notification per channel, notificationType and receiverType: if one already exists, it is returned unchanged and nothing is created, so update that one instead. If the matching one was deleted, it is restored with the values sent. Custom subject/body persist with isDefault false unless explicitly set.
		 */
		post: operations['create-event-notification']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/{calendarId}/notifications/{notificationId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get notification
		 * @description Find Event notification by notificationId
		 */
		get: operations['find-event-notification']
		/**
		 * Update notification
		 * @description Update a notification by id. Only the fields sent change. Subject/body/templateId changes set isDefault false so outbound send uses the stored copy you wrote. For email and SMS, isDefault true goes back to the default copy and clears templateId; WhatsApp and in-app notifications ignore it. Returns a confirmation message, not the notification.
		 */
		put: operations['update-event-notification']
		post?: never
		/**
		 * Delete Notification
		 * @description Delete notification
		 */
		delete: operations['delete-event-notification']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/appointments/{appointmentId}/notes': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Notes
		 * @description Get the notes linked to an appointment. Notes are stored on the appointment's contact.
		 */
		get: operations['get-appointment-notes']
		put?: never
		/**
		 * Create Note
		 * @description Add a note to an appointment. The appointment needs a contact: notes are stored on the contact.
		 */
		post: operations['create-appointment-note']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/appointments/{appointmentId}/notes/{noteId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Note
		 * @description Replace a note's body.
		 */
		put: operations['update-appointment-note']
		post?: never
		/**
		 * Delete Note
		 * @description Delete Note
		 */
		delete: operations['delete-appointment-note']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/blocked-slots': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Blocked Slots
		 * @description Get Blocked Slots. calendarId finds blocks set on an event calendar only. Blocks set on a host (assignedUserId) are found by userId: the host whose blocks to list, including blocks made for personal, round robin and collective calendars.
		 */
		get: operations['get-blocked-slots']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/events': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Calendar Events
		 * @description List appointments (calendar events) between startTime and endTime for a calendar, a group or a user (the host). Send calendarId or groupId, not both. The range is widened to whole days in the location's timezone. Each event's id is the eventId for the appointment routes.
		 */
		get: operations['get-calendar-events']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/events/{eventId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		post?: never
		/**
		 * Delete Event
		 * @description Delete event by ID
		 */
		delete: operations['delete-event']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/events/appointments': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create appointment
		 * @description Create appointment
		 */
		post: operations['create-appointment']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/events/appointments/{eventId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Appointment
		 * @description Get appointment by ID
		 */
		get: operations['get-appointment']
		/**
		 * Update Appointment
		 * @description Update an appointment: send only the fields to change (reschedule, status, host, calendar, title, description). Sending startTime without a status resets the status to the calendar default (confirmed with auto-confirm, otherwise new).
		 */
		put: operations['edit-appointment']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/events/block-slots': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create Block Slot
		 * @description Create block slot
		 */
		post: operations['create-block-slot']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/events/block-slots/{eventId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Block Slot
		 * @description Update block slot by ID
		 */
		put: operations['edit-block-slot']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/groups': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Groups
		 * @description Get all calendar groups in a location.
		 */
		get: operations['get-groups']
		put?: never
		/**
		 * Create Calendar Group
		 * @description Create a calendar group: a set of calendars shown on one booking page under the group slug. Add calendars to it afterwards by moving them into the group.
		 */
		post: operations['create-calendar-group']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/groups/{groupId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Update Group
		 * @description Update a group by ID: name, description and slug. Fields left out keep their value.
		 */
		put: operations['edit-group']
		post?: never
		/**
		 * Delete Group
		 * @description Delete Group
		 */
		delete: operations['delete-group']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/groups/{groupId}/status': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Disable Group
		 * @description Enable or disable a group (isActive). This also enables or disables every calendar in the group. A disabled group is taken off the organic booking pages.
		 */
		put: operations['disable-group']
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/groups/validate-slug': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Validate group slug
		 * @description Check whether a group slug is free. Group slugs are unique across all sub-accounts, and creating or updating a group with a taken slug returns 400 "Group slug is already taken", so check here first.
		 */
		post: operations['validate-groups-slug']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/resources/{resourceType}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List Calendar Resources
		 * @deprecated
		 * @description List calendar resources by resource type and location ID (Services V1)
		 */
		get: operations['fetch-calendar-resources']
		put?: never
		/**
		 * Create Calendar Resource
		 * @deprecated
		 * @description Create calendar resource by resource type (Services V1)
		 */
		post: operations['create-calendar-resource']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/resources/{resourceType}/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Calendar Resource
		 * @deprecated
		 * @description Get calendar resource by ID (Services V1)
		 */
		get: operations['get-calendar-resource']
		/**
		 * Update Calendar Resource
		 * @deprecated
		 * @description Update calendar resource by ID (Services V1)
		 */
		put: operations['update-calendar-resource']
		post?: never
		/**
		 * Delete Calendar Resource
		 * @deprecated
		 * @description Delete calendar resource by ID (Services V1)
		 */
		delete: operations['delete-calendar-resource']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/schedules': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		put?: never
		/**
		 * Create user availability schedule
		 * @description Create new schedule with specified rules, timezone, location, user and calendar associations.
		 */
		post: operations['createSchedule']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/schedules/{id}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get user availability schedule
		 * @description Retrieve a specific schedule by its unique identifier. Returns detailed information including rules, timezone, and associated calendars/users.
		 */
		get: operations['getScheduleById']
		/**
		 * Update user availability schedule
		 * @description Modify an existing schedule by updating its rules, timezone, and name. All fields are optional - only provided fields will be updated. rules replaces the whole list, and the change applies to every calendar in calendarIds.
		 */
		put: operations['updateSchedule']
		post?: never
		/**
		 * Delete user availability schedule
		 * @description Permanently remove a schedule and all its associated rules. This action cannot be undone.
		 */
		delete: operations['deleteSchedule']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/schedules/{id}/associations/{calendarId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		get?: never
		/**
		 * Apply user availability schedule to a calendar
		 * @description Associates a calendar with the given schedule by adding the calendarId to a schedule
		 */
		put: operations['add-calendar-to-schedule']
		post?: never
		/**
		 * Remove user availability schedule from a calendar
		 * @description Removes the association between a team calendar and the given schedule by removing the calendarId from the schedule
		 */
		delete: operations['remove-calendar-from-schedule']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/schedules/event-calendar/{calendarId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get event calendar availability schedule
		 * @description Retrieve the availability schedule for a specific event calendar. Returns the schedule associated with the calendar ID provided in the path.
		 */
		get: operations['getCalendarSchedule']
		/**
		 * Update event calendar availability schedule
		 * @description Update the availability schedule for a specific event calendar. Only provided fields will be updated. The calendar ID is provided in the path.
		 */
		put: operations['updateCalendarSchedule']
		/**
		 * Create event calendar availability schedule
		 * @description Create a new availability schedule specifically for an event calendar. The calendar ID is provided in the path, and schedule rules and timezone are provided in the request body.
		 */
		post: operations['createCalendarSchedule']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/schedules/search': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * List user availability schedule
		 * @description Retrieve user availability schedules based on various filters including location, calendar, and user. Supports pagination.
		 */
		get: operations['getAllSchedules']
		put?: never
		post?: never
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/services/bookings': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Service Bookings
		 * @description Retrieve service bookings for a location within a given date range, with an optional service location filter.
		 */
		get: operations['get-service-bookings']
		put?: never
		/**
		 * Create Service Booking
		 * @description Create a new service booking
		 */
		post: operations['create-service-booking']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/services/bookings/{bookingId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Service Booking by ID
		 * @description Get a specific service booking by ID
		 */
		get: operations['get-service-booking-by-id']
		/**
		 * Update Service Booking
		 * @description Update an existing service booking
		 */
		put: operations['update-service-booking']
		post?: never
		/**
		 * Delete Service Booking
		 * @description Delete a service booking by ID
		 */
		delete: operations['delete-service-booking']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/services/catalog': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Services
		 * @description Get all services in a location.
		 */
		get: operations['get-services-catalog']
		put?: never
		/**
		 * Create Service
		 * @description Create new service in a location.
		 */
		post: operations['create-service-catalog']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/services/catalog/{serviceId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Service by ID
		 * @description Get service by ID.
		 */
		get: operations['get-service-catalog-by-id']
		/**
		 * Update Service
		 * @description Update service by ID.
		 */
		put: operations['update-service-catalog']
		post?: never
		/**
		 * Delete Service
		 * @description Delete service by ID.
		 */
		delete: operations['delete-service-catalog']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/services/locations': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Service Locations
		 * @description Get all service locations
		 */
		get: operations['get-service-locations']
		put?: never
		/**
		 * Create Service Location
		 * @description Create a new service location
		 */
		post: operations['create-service-location']
		delete?: never
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
	'/calendars/services/locations/{serviceLocationId}': {
		parameters: {
			query?: never
			header?: never
			path?: never
			cookie?: never
		}
		/**
		 * Get Service Location by ID
		 * @description Get service location by ID
		 */
		get: operations['get-service-location-by-id']
		/**
		 * Update Service Location
		 * @description Update an existing service location
		 */
		put: operations['update-service-location']
		post?: never
		/**
		 * Delete Service Location
		 * @description Delete a service location by ID
		 */
		delete: operations['delete-service-location']
		options?: never
		head?: never
		patch?: never
		trace?: never
	}
}
export type webhooks = Record<string, never>
export interface components {
	schemas: {
		AllGroupsSuccessfulResponseDTO: {
			/**
			 * @description List of calendar groups
			 * @example [
			 *       {
			 *         "locationId": "ocQHyuzHvysMo5N5VsXc",
			 *         "name": "group a",
			 *         "slug": "15-mins"
			 *       }
			 *     ]
			 */
			groups?: components['schemas']['GroupDTO'][]
		}
		AppointmentCreateSchema: {
			/**
			 * @description Appointment Address
			 * @example Zoom
			 */
			address?: string
			/**
			 * @description Appointment status: new (unconfirmed), confirmed, cancelled, showed, noshow or invalid (completed and active are also accepted). On update, a change of status alone skips the free-slot check.
			 * @example confirmed
			 * @enum {string}
			 */
			appointmentStatus?:
				| 'new'
				| 'confirmed'
				| 'cancelled'
				| 'showed'
				| 'noshow'
				| 'invalid'
				| 'completed'
				| 'active'
			/**
			 * @description The host (user id). Must be on the calendar's team (not checked for collective or event calendars). On update, a new host reassigns the appointment and must be free at that time unless ignoreFreeSlotValidation is true. Event calendars ignore it.
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			assignedUserId?: string
			/**
			 * @description Calendar Id
			 * @example CVokAlI8fgw4WYWoCtQz
			 */
			calendarId: string
			/**
			 * @description Contact Id
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			contactId: string
			/**
			 * @description Appointment Description
			 * @example Booking a call to discuss the project
			 */
			description?: string
			/**
			 * @description End Time
			 * @example 2021-06-23T04:30:00+05:30
			 */
			endTime?: string
			/**
			 * @description If set to true, the minimum scheduling notice and date range would be ignored
			 * @example false
			 */
			ignoreDateRange?: boolean
			/**
			 * @description If true the time slot validation would be avoided for any appointment creation (even the ignoreDateRange)
			 * @example true
			 */
			ignoreFreeSlotValidation?: boolean
			/**
			 * @description Location Id
			 * @example C2QujeCh8ZnC7al2InWR
			 */
			locationId: string
			/**
			 * @description The unique identifier for the meeting location.
			 *     - This value can be found in `calendar.locationConfigurations`or `calendar.teamMembers[].locationConfigurations`
			 * @default default
			 * @example custom_0
			 */
			meetingLocationId: string
			/**
			 * @description Meeting location type.
			 *     - If `address` is provided in the request body, the `meetingLocationType` defaults to **custom**.
			 * @example custom
			 * @enum {string}
			 */
			meetingLocationType?:
				| 'custom'
				| 'zoom'
				| 'gmeet'
				| 'phone'
				| 'address'
				| 'ms_teams'
				| 'google'
			/**
			 * @description Flag to override location config
			 *     - **false** - If only `meetingLocationId` is provided
			 *     - **true** - If only `meetingLocationType` is provided
			 * @example true
			 */
			overrideLocationConfig?: boolean
			/**
			 * @description RRULE as per the iCalendar (RFC 5545) specification for recurring events. DTSTART is not required, instance ids are calculated on the basis of startTime of the event. The rrule only be applied if ignoreFreeSlotValidation is true.
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20210623T043000Z
			 *     EXDATE:20211105T040000Z,20211105T040000Z
			 */
			rrule?: string
			/**
			 * @description Start Time
			 * @example 2021-06-23T03:30:00+05:30
			 */
			startTime: string
			/**
			 * @description Title
			 * @example Test Event
			 */
			title?: string
			/**
			 * @description If set to false, the automations will not run. Defaults to true
			 * @default true
			 * @example false
			 */
			toNotify: boolean
		}
		AppointmentEditSchema: {
			/**
			 * @description Appointment Address
			 * @example Zoom
			 */
			address?: string
			/**
			 * @description Appointment status: new (unconfirmed), confirmed, cancelled, showed, noshow or invalid (completed and active are also accepted). On update, a change of status alone skips the free-slot check.
			 * @example confirmed
			 * @enum {string}
			 */
			appointmentStatus?:
				| 'new'
				| 'confirmed'
				| 'cancelled'
				| 'showed'
				| 'noshow'
				| 'invalid'
				| 'completed'
				| 'active'
			/**
			 * @description The host (user id). Must be on the calendar's team (not checked for collective or event calendars). On update, a new host reassigns the appointment and must be free at that time unless ignoreFreeSlotValidation is true. Event calendars ignore it.
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			assignedUserId?: string
			/**
			 * @description Move the appointment to another calendar. Leave out to keep it on its calendar.
			 * @example CVokAlI8fgw4WYWoCtQz
			 */
			calendarId?: string
			/**
			 * @description Appointment Description
			 * @example Booking a call to discuss the project
			 */
			description?: string
			/**
			 * @description New end time, ISO 8601 with the UTC offset. Ignored unless startTime is sent too.
			 * @example 2021-06-23T04:30:00+05:30
			 */
			endTime?: string
			/**
			 * @description If set to true, the minimum scheduling notice and date range would be ignored
			 * @example false
			 */
			ignoreDateRange?: boolean
			/**
			 * @description If true the time slot validation would be avoided for any appointment creation (even the ignoreDateRange)
			 * @example true
			 */
			ignoreFreeSlotValidation?: boolean
			/**
			 * @description The unique identifier for the meeting location.
			 *     - This value can be found in `calendar.locationConfigurations`or `calendar.teamMembers[].locationConfigurations`
			 * @default default
			 * @example custom_0
			 */
			meetingLocationId: string
			/**
			 * @description Meeting location type.
			 *     - If `address` is provided in the request body, the `meetingLocationType` defaults to **custom**.
			 * @example custom
			 * @enum {string}
			 */
			meetingLocationType?:
				| 'custom'
				| 'zoom'
				| 'gmeet'
				| 'phone'
				| 'address'
				| 'ms_teams'
				| 'google'
			/**
			 * @description Flag to override location config
			 *     - **false** - If only `meetingLocationId` is provided
			 *     - **true** - If only `meetingLocationType` is provided
			 * @example true
			 */
			overrideLocationConfig?: boolean
			/**
			 * @description RRULE as per the iCalendar (RFC 5545) specification for recurring events. DTSTART is not required, instance ids are calculated on the basis of startTime of the event. The rrule only be applied if ignoreFreeSlotValidation is true.
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20210623T043000Z
			 *     EXDATE:20211105T040000Z,20211105T040000Z
			 */
			rrule?: string
			/**
			 * @description New start time, ISO 8601 with the UTC offset. Sent without endTime, the appointment keeps its current length (the calendar's slot duration is used when the appointment moves to another calendar). The new time must be an open slot on the calendar (for the host, on team calendars) unless ignoreFreeSlotValidation is true.
			 * @example 2021-06-23T03:30:00+05:30
			 */
			startTime?: string
			/**
			 * @description Title
			 * @example Test Event
			 */
			title?: string
			/**
			 * @description If set to false, the automations will not run. Defaults to true
			 * @default true
			 * @example false
			 */
			toNotify: boolean
		}
		AppointmentSchemaResponse: {
			/**
			 * @description Appointment Address
			 * @example Zoom
			 */
			address?: string
			/**
			 * @description Appointment status
			 * @example confirmed
			 * @enum {string}
			 */
			appointmentStatus?:
				| 'new'
				| 'confirmed'
				| 'cancelled'
				| 'showed'
				| 'noshow'
				| 'invalid'
				| 'active'
				| 'completed'
			/**
			 * @description Assigned User Id
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			assignedUserId?: string
			/**
			 * @description Calendar Id
			 * @example CVokAlI8fgw4WYWoCtQz
			 */
			calendarId: string
			/**
			 * @description Contact Id
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			contactId: string
			/**
			 * @description Who booked the appointment and from where.
			 * @example {
			 *       "userId": null,
			 *       "source": "third_party"
			 *     }
			 */
			createdBy?: components['schemas']['CreatedOrUpdatedBy']
			/**
			 * @description Date Added
			 * @example 2021-06-23T03:30:00+05:30
			 */
			dateAdded: string
			/**
			 * @description Date Updated
			 * @example 2021-06-23T04:30:00+05:30
			 */
			dateUpdated: string
			/**
			 * @description End Time
			 * @example 2021-06-23T04:30:00+05:30
			 */
			endTime?: string
			/**
			 * @description Id
			 * @example 0TkCdp9PfvLeWKYRRvIz
			 */
			id: string
			/**
			 * @description true if the event is recurring otherwise false
			 * @example true
			 */
			isRecurring?: boolean
			/**
			 * @description Location Id
			 * @example C2QujeCh8ZnC7al2InWR
			 */
			locationId: string
			/**
			 * @description Meeting Location Type
			 * @default default
			 * @example custom
			 */
			meetingLocationType: string
			/**
			 * @description RRULE as per the iCalendar (RFC 5545) specification for recurring events
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20210623T043000Z
			 *     EXDATE:20211105T040000Z,20211105T040000Z
			 */
			rrule?: string
			/**
			 * @description Start Time
			 * @example 2021-06-23T03:30:00+05:30
			 */
			startTime?: string
			/**
			 * @description Title
			 * @example Test Event
			 */
			title?: string
		}
		Availability: {
			/**
			 * @description Formulate the date string in the format of `<YYYY-MM-DD in local timezone>T00:00:00.000Z`.
			 * @example 2023-09-24T00:00:00.000Z
			 */
			date: string
			/**
			 * @description Whether this availability is deleted
			 * @default false
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Available hours for the date
			 * @example [
			 *       {
			 *         "openHour": 8,
			 *         "openMinute": 0,
			 *         "closeHour": 17,
			 *         "closeMinute": 0
			 *       }
			 *     ]
			 */
			hours: components['schemas']['Hour'][]
		}
		BadRequestDTO: {
			/** @example Bad Request */
			message?: string
			/** @example 400 */
			statusCode?: number
		}
		BlockedSlotSuccessfulResponseDto: {
			/**
			 * @description The host whose time is blocked on every calendar they host, for blocks made with assignedUserId.
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			assignedUserId?: string
			/**
			 * @description The event calendar the block is on, for blocks made with calendarId.
			 * @example CVokAlI8fgw4WYWoCtQz
			 */
			calendarId?: string
			/**
			 * @description End Time
			 * @example 2021-06-23T04:30:00+05:30
			 */
			endTime: Record<string, never>
			/**
			 * @description Id
			 * @example 0TkCdp9PfvLeWKYRRvIz
			 */
			id: string
			/**
			 * @description Location Id
			 * @example C2QujeCh8ZnC7al2InWR
			 */
			locationId: string
			/**
			 * @description Start Time
			 * @example 2021-06-23T03:30:00+05:30
			 */
			startTime: Record<string, never>
			/**
			 * @description Title
			 * @example My event
			 */
			title: string
		}
		BlockSlotCreateRequestDTO: {
			/**
			 * @description Either calendarId or assignedUserId can be set, not both. The user whose time is blocked. Use this, not calendarId, for personal, round robin and collective calendars.
			 * @example CVokAlI8fgw4WYWoCtQz
			 */
			assignedUserId?: string
			/**
			 * @description Either calendarId or assignedUserId can be set, not both. Event (class) calendars only. To block time on any other calendar type, leave calendarId out and set assignedUserId to the host's user id: that blocks the host on every calendar they host.
			 * @example CVokAlI8fgw4WYWoCtQz
			 */
			calendarId?: string
			/**
			 * @description End Time. ISO 8601 with the UTC offset, e.g. 2026-11-09T14:00:00+05:30. A time without an offset is read as UTC.
			 * @example 2021-06-23T04:30:00+05:30
			 */
			endTime?: string
			/**
			 * @description Location Id
			 * @example C2QujeCh8ZnC7al2InWR
			 */
			locationId: string
			/**
			 * @description Start Time. ISO 8601 with the UTC offset, e.g. 2026-11-09T14:00:00+05:30. A time without an offset is read as UTC.
			 * @example 2021-06-23T03:30:00+05:30
			 */
			startTime?: string
			/**
			 * @description Title
			 * @example Test Event
			 */
			title?: string
		}
		BlockSlotEditRequestDTO: {
			/**
			 * @description Either calendarId or assignedUserId can be set, not both. The user whose time is blocked. Use this, not calendarId, for personal, round robin and collective calendars.
			 * @example CVokAlI8fgw4WYWoCtQz
			 */
			assignedUserId?: string
			/**
			 * @description Either calendarId or assignedUserId can be set, not both. Leave both out to keep the block where it is. Event (class) calendars only. To block time on any other calendar type, leave calendarId out and set assignedUserId to the host's user id: that blocks the host on every calendar they host.
			 * @example CVokAlI8fgw4WYWoCtQz
			 */
			calendarId?: string
			/**
			 * @description End Time. ISO 8601 with the UTC offset, e.g. 2026-11-09T14:00:00+05:30. A time without an offset is read as UTC. Must be after the start (the block's stored start when startTime is not sent), or the update fails with 422 "Invalid slot range".
			 * @example 2021-06-23T04:30:00+05:30
			 */
			endTime?: string
			/**
			 * @description Location Id
			 * @example C2QujeCh8ZnC7al2InWR
			 */
			locationId?: string
			/**
			 * @description Start Time. ISO 8601 with the UTC offset, e.g. 2026-11-09T14:00:00+05:30. A time without an offset is read as UTC. To move or resize a block, send both startTime and endTime. If you send only one of them, the block's other stored time is used: the start must stay before the end, or the update fails with 422 "Invalid slot range".
			 * @example 2021-06-23T03:30:00+05:30
			 */
			startTime?: string
			/**
			 * @description Title
			 * @example Test Event
			 */
			title?: string
		}
		CalendarByIdSuccessfulResponseDTO: {
			/**
			 * @description Calendar details
			 * @example {
			 *       "id": "0TkCdp9PfvLeWKYRRvIz",
			 *       "name": "test calendar",
			 *       "locationId": "ocQHyuzHvysMo5N5VsXc"
			 *     }
			 */
			calendar: components['schemas']['CalendarDTO']
		}
		CalendarCreateDTO: {
			/**
			 * @description Alert email address
			 * @example alerts@example.com
			 */
			alertEmail?: string
			/**
			 * @description Minimum scheduling notice before a booking (unit: allowBookingAfterUnit). 0 = no minimum.
			 * @example 4
			 */
			allowBookingAfter?: number
			/**
			 * @description Unit for minimum scheduling notice
			 * @example days
			 * @enum {string}
			 */
			allowBookingAfterUnit?:
				| 'hours'
				| 'days'
				| 'weeks'
				| 'months'
				| 'mins'
			/**
			 * @description Booking window: how far ahead bookings are allowed (unit: allowBookingForUnit). 0 = no limit.
			 * @example 30
			 */
			allowBookingFor?: number
			/**
			 * @description Unit for controlling the duration for which booking would be allowed for
			 * @example days
			 * @enum {string}
			 */
			allowBookingForUnit?: 'days' | 'weeks' | 'months'
			/**
			 * @description Allow cancellation of appointments
			 * @default true
			 * @example true
			 */
			allowCancellation: boolean
			/**
			 * @description Allow rescheduling of appointments
			 * @default true
			 * @example true
			 */
			allowReschedule: boolean
			/**
			 * @deprecated
			 * @description Deprecated: use appointmentPerDay instead. Daily booking limit (unset = no limit).
			 * @example 8
			 */
			appoinmentPerDay?: number
			/**
			 * @deprecated
			 * @description Deprecated: use appointmentPerSlot instead. Maximum bookings per slot (per user). Maximum seats per slot in case of Class Booking Calendar.
			 * @default 1
			 * @example 1
			 */
			appoinmentPerSlot: number
			/**
			 * @description Daily booking limit: appointments that can be booked per day. Unset = no limit; 0 allows none.
			 * @example 8
			 */
			appointmentPerDay?: number
			/**
			 * @description Maximum bookings per slot (per user). Maximum seats per slot in case of Class Booking Calendar.
			 * @default 1
			 * @example 1
			 */
			appointmentPerSlot: number
			/**
			 * @description Auto-confirm appointments
			 * @default true
			 * @example true
			 */
			autoConfirm: boolean
			/**
			 * @deprecated
			 * @description While we will support this property for backward compatibility, it is recommended to use 'Availability' APIs instead.
			 * @example [
			 *       {
			 *         "date": "2023-09-24T00:00:00.000Z",
			 *         "hours": [
			 *           {
			 *             "openHour": 8,
			 *             "openMinute": 0,
			 *             "closeHour": 17,
			 *             "closeMinute": 0
			 *           }
			 *         ],
			 *         "deleted": false
			 *       }
			 *     ]
			 */
			availabilities?: components['schemas']['Availability'][]
			/**
			 * @deprecated
			 * @description While we will support this property for backward compatibility, it is not required anymore.
			 * @example 0
			 * @enum {number}
			 */
			availabilityType?: 0 | 1
			/**
			 * @description Calendar cover image URL
			 * @example https://path-to-image.com
			 */
			calendarCoverImage?: string
			/**
			 * @description Calendar type
			 * @example round_robin
			 * @enum {string}
			 */
			calendarType?:
				| 'round_robin'
				| 'event'
				| 'class_booking'
				| 'collective'
				| 'service_booking'
				| 'personal'
			/**
			 * @description Consent label text
			 * @example I confirm that I want to receive content from this company using any contact information I provide.
			 */
			consentLabel?: string
			/**
			 * @description Calendar description
			 * @example this is used for testing
			 */
			description?: string
			/**
			 * @description Enable recurring appointments for the calendars. Please note that only one member should be added in the calendar to enable this
			 * @default false
			 * @example false
			 */
			enableRecurring: boolean
			/**
			 * @description Color for calendar events in hex format
			 * @default #039be5
			 * @example #039BE5
			 */
			eventColor: string
			/**
			 * @description Title for calendar events
			 * @default {{contact.name}}
			 * @example {{contact.name}}
			 */
			eventTitle: string
			/**
			 * @description Event type for round robin distribution
			 * @default RoundRobin_OptimizeForAvailability
			 * @example RoundRobin_OptimizeForAvailability
			 * @enum {string}
			 */
			eventType:
				| 'RoundRobin_OptimizeForAvailability'
				| 'RoundRobin_OptimizeForEqualDistribution'
			/**
			 * @description Form ID to be used for booking
			 * @example YlWd2wuCAZQzh2cH1fVZ
			 */
			formId?: string
			/**
			 * @description Redirect URL after form submission
			 * @example https://example.com/thank-you
			 */
			formSubmitRedirectURL?: string
			/**
			 * @description Thank you message displayed after form submission
			 * @example Thank you for booking!
			 */
			formSubmitThanksMessage?: string
			/**
			 * @description Action after form submission
			 * @default ThankYouMessage
			 * @example ThankYouMessage
			 * @enum {string}
			 */
			formSubmitType: 'RedirectURL' | 'ThankYouMessage'
			/**
			 * @description Send Google invitation emails
			 * @default false
			 * @example true
			 */
			googleInvitationEmails: boolean
			/**
			 * @description Group Id
			 * @example BqTwX8QFwXzpegMve9EQ
			 */
			groupId?: string
			/**
			 * @description Type of guest allowed
			 * @example count_only
			 * @enum {string}
			 */
			guestType?: 'count_only' | 'collect_detail'
			/**
			 * @description Should the created calendar be active or draft
			 * @default true
			 * @example true
			 */
			isActive: boolean
			/**
			 * @description Whether payment mode is live
			 * @example false
			 */
			isLivePaymentMode?: boolean
			/**
			 * @description Meeting location configuration for event calendar
			 * @example [
			 *       {
			 *         "kind": "custom",
			 *         "location": "https://meet.google.com/abc-def"
			 *       }
			 *     ]
			 */
			locationConfigurations?: components['schemas']['LocationConfiguration'][]
			/**
			 * @description Location ID
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			locationId: string
			/**
			 * @description Look Busy Configuration
			 * @example {
			 *       "enabled": true,
			 *       "lookBusyPercentage": 50
			 *     }
			 */
			lookBusyConfig?: components['schemas']['LookBusyConfiguration']
			/**
			 * @deprecated
			 * @description 🚨 Deprecated! Use `locationConfigurations.location` or `teamMembers[].locationConfigurations.location` instead.
			 */
			readonly meetingLocation?: string
			/**
			 * @description Calendar name
			 * @example test calendar
			 */
			name: string
			/**
			 * @description Notes for the calendar
			 * @example Please arrive 10 minutes early.
			 */
			notes?: string
			/**
			 * @deprecated
			 * @description 🚨 Deprecated! Please use 'Calendar Notifications APIs' instead.
			 */
			notifications?: components['schemas']['CalendarNotification'][]
			/**
			 * @deprecated
			 * @description While we will support this property for backward compatibility, it is recommended to use 'Availability' APIs instead. When no open hours are set, GET returns an empty object ({}). Leave the field out when sending a calendar read with GET back to create, or create rejects it.
			 * @example [
			 *       {
			 *         "daysOfTheWeek": [
			 *           1,
			 *           2,
			 *           3,
			 *           4,
			 *           5
			 *         ],
			 *         "hours": [
			 *           {
			 *             "openHour": 8,
			 *             "openMinute": 0,
			 *             "closeHour": 17,
			 *             "closeMinute": 0
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			openHours?: components['schemas']['OpenHour'][]
			/**
			 * @description Facebook Pixel ID for tracking
			 * @example 1234567890
			 */
			pixelId?: string
			/**
			 * @description Buffer before each meeting: extra time blocked before an appointment, to get ready. Unit: preBufferUnit.
			 * @example 10
			 */
			preBuffer?: number
			/**
			 * @description Unit for pre-buffer.
			 * @example mins
			 * @enum {string}
			 */
			preBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Recurring appointment configuration
			 * @example {
			 *       "freq": "WEEKLY",
			 *       "count": 4,
			 *       "bookingOption": "skip",
			 *       "bookingOverlapDefaultStatus": "confirmed"
			 *     }
			 */
			recurring?: components['schemas']['Recurring']
			/**
			 * @description Assign contact to team member on booking
			 * @example true
			 */
			shouldAssignContactToTeamMember?: boolean
			/**
			 * @description Send alert emails to assigned team member
			 * @example false
			 */
			shouldSendAlertEmailsToAssignedMember?: boolean
			/**
			 * @description Skip assigning contact if contact already exists
			 * @example false
			 */
			shouldSkipAssigningContactForExisting?: boolean
			/**
			 * @description Buffer after each meeting: extra time blocked after an appointment, to wrap up. Unit: slotBufferUnit.
			 * @example 15
			 */
			slotBuffer?: number
			/**
			 * @description Unit for slot buffer.
			 * @example mins
			 * @enum {string}
			 */
			slotBufferUnit?: 'mins' | 'hours'
			/**
			 * @description This controls the duration of the meeting
			 * @default 30
			 * @example 30
			 */
			slotDuration: number
			/**
			 * @description Unit for slot duration.
			 * @example mins
			 * @enum {string}
			 */
			slotDurationUnit?: 'mins' | 'hours'
			/**
			 * @description Slot interval reflects the amount of time the between booking slots that will be shown in the calendar.
			 * @default 30
			 * @example 30
			 */
			slotInterval: number
			/**
			 * @description Unit for slot interval.
			 * @example mins
			 * @enum {string}
			 */
			slotIntervalUnit?: 'mins' | 'hours'
			/**
			 * @description Legacy calendar slug. The booking page does not read it: set widgetSlug to change the booking link.
			 * @example test1
			 */
			slug?: string
			/**
			 * @description Enable sticky contact assignment
			 * @example true
			 */
			stickyContact?: boolean
			/**
			 * @description Team members are required for calendars of type: Round Robin, Collective, Class, Service. Personal calendar must have exactly one team member.
			 * @example [
			 *       {
			 *         "userId": "ocQHyuzHvysMo5N5VsXc",
			 *         "priority": 0.5,
			 *         "isPrimary": true
			 *       }
			 *     ]
			 */
			teamMembers?: components['schemas']['TeamMember'][]
			/**
			 * @description Booking link slug: the booking page URL ends with /widget/bookings/{widgetSlug}. Must be unique.
			 * @example test1
			 */
			widgetSlug?: string
			/**
			 * @description Calendar widget type. Choose "default" for "neo" and "classic" for "classic" layout.
			 * @default classic
			 * @example classic
			 * @enum {string}
			 */
			widgetType: 'default' | 'classic'
		}
		CalendarDeleteSuccessfulResponseDTO: {
			/**
			 * @description Success
			 * @example true
			 */
			success: boolean
		}
		CalendarDTO: {
			/**
			 * @description Alert email address
			 * @example alerts@example.com
			 */
			alertEmail?: string
			/**
			 * @description Minimum scheduling notice before a booking (unit: allowBookingAfterUnit). 0 = no minimum.
			 * @example 4
			 */
			allowBookingAfter?: number
			/**
			 * @description Unit for minimum scheduling notice
			 * @example days
			 * @enum {string}
			 */
			allowBookingAfterUnit?:
				| 'hours'
				| 'days'
				| 'weeks'
				| 'months'
				| 'mins'
			/**
			 * @description Booking window: how far ahead bookings are allowed (unit: allowBookingForUnit). 0 = no limit.
			 * @example 30
			 */
			allowBookingFor?: number
			/**
			 * @description Unit for controlling the duration for which booking would be allowed for
			 * @example days
			 * @enum {string}
			 */
			allowBookingForUnit?: 'days' | 'weeks' | 'months'
			/**
			 * @description Allow cancellation of appointments
			 * @default true
			 * @example true
			 */
			allowCancellation: boolean
			/**
			 * @description Allow rescheduling of appointments
			 * @default true
			 * @example true
			 */
			allowReschedule: boolean
			/**
			 * @deprecated
			 * @description Deprecated: use appointmentPerDay instead. Daily booking limit (unset = no limit).
			 * @example 8
			 */
			appoinmentPerDay?: number
			/**
			 * @deprecated
			 * @description Deprecated: use appointmentPerSlot instead. Maximum bookings per slot (per user). Maximum seats per slot in case of Class Booking Calendar.
			 * @default 1
			 * @example 1
			 */
			appoinmentPerSlot: number
			/**
			 * @description Daily booking limit: appointments that can be booked per day. Unset = no limit; 0 allows none.
			 * @example 8
			 */
			appointmentPerDay?: number
			/**
			 * @description Maximum bookings per slot (per user). Maximum seats per slot in case of Class Booking Calendar.
			 * @default 1
			 * @example 1
			 */
			appointmentPerSlot: number
			/**
			 * @description Auto-confirm appointments
			 * @default true
			 * @example true
			 */
			autoConfirm: boolean
			/**
			 * @deprecated
			 * @description While we will support this property for backward compatibility, it is recommended to use 'Availability' APIs instead.
			 * @example [
			 *       {
			 *         "date": "2023-09-24T00:00:00.000Z",
			 *         "hours": [
			 *           {
			 *             "openHour": 8,
			 *             "openMinute": 0,
			 *             "closeHour": 17,
			 *             "closeMinute": 0
			 *           }
			 *         ],
			 *         "deleted": false
			 *       }
			 *     ]
			 */
			availabilities?: components['schemas']['Availability'][]
			/**
			 * @deprecated
			 * @description While we will support this property for backward compatibility, it is not required anymore.
			 * @example 0
			 * @enum {number}
			 */
			availabilityType?: 0 | 1
			/**
			 * @description Calendar cover image URL
			 * @example https://path-to-image.com
			 */
			calendarCoverImage?: string
			/**
			 * @description Calendar type
			 * @example RoundRobin
			 * @enum {string}
			 */
			calendarType?:
				| 'round_robin'
				| 'event'
				| 'class_booking'
				| 'collective'
				| 'service_booking'
				| 'personal'
			/**
			 * @description Consent label text
			 * @example I confirm that I want to receive content from this company using any contact information I provide.
			 */
			consentLabel?: string
			/**
			 * @description Calendar description
			 * @example this is used for testing
			 */
			description?: string
			/**
			 * @description Enable recurring appointments for the calendars. Please note that only one member should be added in the calendar to enable this
			 * @default false
			 * @example false
			 */
			enableRecurring: boolean
			/**
			 * @description Color for calendar events in hex format
			 * @default #039be5
			 * @example #039BE5
			 */
			eventColor: string
			/**
			 * @description Title for calendar events
			 * @default {{contact.name}}
			 * @example {{contact.name}}
			 */
			eventTitle: string
			/**
			 * @description Event type for round robin distribution
			 * @default RoundRobin_OptimizeForAvailability
			 * @example RoundRobin_OptimizeForAvailability
			 * @enum {string}
			 */
			eventType:
				| 'RoundRobin_OptimizeForAvailability'
				| 'RoundRobin_OptimizeForEqualDistribution'
			/**
			 * @description Form ID to be used for booking
			 * @example YlWd2wuCAZQzh2cH1fVZ
			 */
			formId?: string
			/**
			 * @description Redirect URL after form submission
			 * @example https://example.com/thank-you
			 */
			formSubmitRedirectURL?: string
			/**
			 * @description Thank you message displayed after form submission
			 * @example Thank you for booking!
			 */
			formSubmitThanksMessage?: string
			/**
			 * @description Action after form submission
			 * @default ThankYouMessage
			 * @example ThankYouMessage
			 * @enum {string}
			 */
			formSubmitType: 'RedirectURL' | 'ThankYouMessage'
			/**
			 * @description Send Google invitation emails
			 * @default false
			 * @example true
			 */
			googleInvitationEmails: boolean
			/**
			 * @description Group Id
			 * @example BqTwX8QFwXzpegMve9EQ
			 */
			groupId?: string
			/**
			 * @description Type of guest allowed
			 * @example count_only
			 * @enum {string}
			 */
			guestType?: 'count_only' | 'collect_detail'
			/**
			 * @description Calendar ID
			 * @example 0TkCdp9PfvLeWKYRRvIz
			 */
			id: string
			/**
			 * @description Should the created calendar be active or draft
			 * @default true
			 * @example true
			 */
			isActive: boolean
			/**
			 * @description Whether payment mode is live
			 * @example false
			 */
			isLivePaymentMode?: boolean
			/**
			 * @description Meeting location configuration for event calendar
			 * @example [
			 *       {
			 *         "kind": "custom",
			 *         "location": "https://meet.google.com/abc-def"
			 *       }
			 *     ]
			 */
			locationConfigurations?: components['schemas']['LocationConfigurationResponse'][]
			/**
			 * @description Location ID
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			locationId: string
			/**
			 * @description Look Busy Configuration
			 * @example {
			 *       "enabled": true,
			 *       "lookBusyPercentage": 50
			 *     }
			 */
			lookBusyConfig?: components['schemas']['LookBusyConfiguration']
			/**
			 * @deprecated
			 * @description 🚨 Deprecated! Use `locationConfigurations.location` or `teamMembers[].locationConfigurations.location` instead.
			 */
			readonly meetingLocation?: string
			/**
			 * @description Calendar name
			 * @example test calendar
			 */
			name: string
			/**
			 * @description Notes for the calendar
			 * @example Please arrive 10 minutes early.
			 */
			notes?: string
			/**
			 * @deprecated
			 * @description 🚨 Deprecated! Please use 'Calendar Notifications APIs' instead.
			 */
			notifications?: components['schemas']['CalendarNotification'][]
			/**
			 * @deprecated
			 * @description While we will support this property for backward compatibility, it is recommended to use 'Availability' APIs instead. When no open hours are set, GET returns an empty object ({}). Leave the field out when sending a calendar read with GET back to create, or create rejects it.
			 * @example [
			 *       {
			 *         "daysOfTheWeek": [
			 *           1,
			 *           2,
			 *           3,
			 *           4,
			 *           5
			 *         ],
			 *         "hours": [
			 *           {
			 *             "openHour": 8,
			 *             "openMinute": 0,
			 *             "closeHour": 17,
			 *             "closeMinute": 0
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			openHours?: components['schemas']['OpenHour'][]
			/**
			 * @description Facebook Pixel ID for tracking
			 * @example 1234567890
			 */
			pixelId?: string
			/**
			 * @description Buffer before each meeting: extra time blocked before an appointment, to get ready. Unit: preBufferUnit.
			 * @example 10
			 */
			preBuffer?: number
			/**
			 * @description Unit for pre-buffer.
			 * @example mins
			 * @enum {string}
			 */
			preBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Recurring appointment configuration
			 * @example {
			 *       "freq": "WEEKLY",
			 *       "count": 4,
			 *       "bookingOption": "skip",
			 *       "bookingOverlapDefaultStatus": "confirmed"
			 *     }
			 */
			recurring?: components['schemas']['Recurring']
			/**
			 * @description Assign contact to team member on booking
			 * @example true
			 */
			shouldAssignContactToTeamMember?: boolean
			/**
			 * @description Send alert emails to assigned team member
			 * @example false
			 */
			shouldSendAlertEmailsToAssignedMember?: boolean
			/**
			 * @description Skip assigning contact if contact already exists
			 * @example false
			 */
			shouldSkipAssigningContactForExisting?: boolean
			/**
			 * @description Buffer after each meeting: extra time blocked after an appointment, to wrap up. Unit: slotBufferUnit.
			 * @example 15
			 */
			slotBuffer?: number
			/**
			 * @description Unit for slot buffer.
			 * @example mins
			 * @enum {string}
			 */
			slotBufferUnit?: 'mins' | 'hours'
			/**
			 * @description This controls the duration of the meeting
			 * @default 30
			 * @example 30
			 */
			slotDuration: number
			/**
			 * @description Unit for slot duration.
			 * @example mins
			 * @enum {string}
			 */
			slotDurationUnit?: 'mins' | 'hours'
			/**
			 * @description Slot interval reflects the amount of time the between booking slots that will be shown in the calendar.
			 * @default 30
			 * @example 30
			 */
			slotInterval: number
			/**
			 * @description Unit for slot interval.
			 * @example mins
			 * @enum {string}
			 */
			slotIntervalUnit?: 'mins' | 'hours'
			/**
			 * @description Legacy calendar slug. The booking page does not read it: set widgetSlug to change the booking link.
			 * @example test1
			 */
			slug?: string
			/**
			 * @description Enable sticky contact assignment
			 * @example true
			 */
			stickyContact?: boolean
			/**
			 * @description Team members are for calendars of type: Round Robin, Collective, Class, Service. Personal calendar must have exactly one team member.
			 * @example [
			 *       {
			 *         "userId": "ocQHyuzHvysMo5N5VsXc",
			 *         "priority": 0.5,
			 *         "isPrimary": true
			 *       }
			 *     ]
			 */
			teamMembers?: components['schemas']['TeamMemberResponse'][]
			/**
			 * @description Booking link slug: the booking page URL ends with /widget/bookings/{widgetSlug}. Must be unique.
			 * @example test1
			 */
			widgetSlug?: string
			/**
			 * @description Calendar widget type. Choose "default" for "neo" and "classic" for "classic" layout.
			 * @default classic
			 * @example classic
			 * @enum {string}
			 */
			widgetType: 'default' | 'classic'
		}
		CalendarEventDTO: {
			/**
			 * @description Calendar Event address
			 * @example https://meet.google.com/yqp-gogr-wve
			 */
			address?: string
			/**
			 * @description Appointment Status
			 * @example confirmed
			 */
			appointmentStatus: string
			/**
			 * @description Ids of associated resources rooms and/or equipments
			 * @example [
			 *       "YlWd2wuCAZQzh2cH1fVZ",
			 *       "BqTwX5hA2NLRadBMgR6M"
			 *     ]
			 */
			assignedResources?: string[]
			/**
			 * @description AssignedUser - the primary owner of an appointment
			 * @example YlWd2wuCAZQzh2cH1fVZ
			 */
			assignedUserId: string
			/**
			 * @description Calendar ID
			 * @example BqTwX8QFwXzpegMve9EQ
			 */
			calendarId: string
			/**
			 * @description Contact ID
			 * @example 9NkT25Vor1v4aQatFsv2
			 */
			contactId: string
			/**
			 * @description Appointment booked by metadata
			 * @example {
			 *       "userId": "YlWd2wuCAZQzh2cH1fVZ",
			 *       "source": "third_party"
			 *     }
			 */
			createdBy?: components['schemas']['CreatedOrUpdatedBy']
			/**
			 * @description Date Added
			 * @example 2023-09-25T16:00:00+05:30
			 */
			dateAdded: Record<string, never>
			/**
			 * @description Date Updated
			 * @example 2023-09-25T16:00:00+05:30
			 */
			dateUpdated: Record<string, never>
			/**
			 * @description Tells if a calendar event has been deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Description
			 * @example Some dummy description
			 */
			description?: string
			/**
			 * @description End Time
			 * @example 2023-09-25T16:00:00+05:30
			 */
			endTime: Record<string, never>
			/**
			 * @description Group ID
			 * @example 9NkT25Vor1v4aQatFsv2
			 */
			groupId: string
			/**
			 * @description Event Id or Instance id for a recurring event
			 * @example ocQHyuzHvysMo5N5VsXc
			 * @example ocQHyuzHvysMo5N5VsXc
			 * @example ocQHyuzHvysMo5N5VsXc_1729821600000_1800
			 */
			id: string
			/**
			 * @description true if the event is recurring otherwise false
			 * @example true
			 */
			isRecurring?: boolean
			/**
			 * @description Location ID
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			locationId: string
			/**
			 * @description Master event id for a recurring instance
			 * @example ocWd2wuBGAQzh2cH1fSZ
			 */
			masterEventId?: string
			/**
			 * @description Notes
			 * @example Some dummy note
			 */
			notes?: string
			/**
			 * Format: date-time
			 * @description Timestamp of when the appointment was last rescheduled. Only present for rescheduled appointments.
			 * @example 2023-09-25T16:00:00+05:30
			 */
			rescheduledAt?: string
			/**
			 * @description RRULE as per the iCalendar (RFC 5545) specification for recurring events. DTSTART is not required, instance ids are calculated on the basis of startTime of the event.
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5
			 * @example RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20210623T043000Z
			 *     EXDATE:20211105T040000Z,20211105T040000Z
			 */
			rrule?: string
			/**
			 * @description Start Time
			 * @example 2023-09-25T16:00:00+05:30
			 */
			startTime: Record<string, never>
			/**
			 * @description Calendar Event title
			 * @example Appointment with GHL Dev team
			 */
			title: string
			/**
			 * @description Users - the secondary owners of an appointment.
			 * @example [
			 *       "YlWd2wuCAZQzh2cH1fVZ",
			 *       "9NkT25Vor1v4aQatFsv2"
			 *     ]
			 */
			users: string[]
		}
		CalendarNotification: {
			/**
			 * @description Comma separated emails
			 * @example user1@testemail.com,user2@testemail.com
			 */
			selectedUsers: string
			/**
			 * @description Send notification to contact
			 * @example false
			 */
			shouldSendToContact: boolean
			/**
			 * @description Send notification to guest
			 * @example false
			 */
			shouldSendToGuest: boolean
			/**
			 * @description Send notification to selected users
			 * @example false
			 */
			shouldSendToSelectedUsers: boolean
			/**
			 * @description Send notification to user
			 * @example false
			 */
			shouldSendToUser: boolean
			/**
			 * @description Calendar Notification
			 * @default email
			 * @example email
			 * @enum {string}
			 */
			type: 'email'
		}
		CalendarNotificationDeleteResponseDTO: {
			/**
			 * @description Result of delete/update operation
			 * @example Notification deleted successfully
			 */
			message: string
		}
		CalendarNotificationResponseDTO: {
			/**
			 * @description Notification ID
			 * @example 629a5d0a8c3f2b001f3d4e5a
			 */
			_id?: string
			/**
			 * @description Additional email addresses to receive notifications
			 * @example [
			 *       "example1@email.com",
			 *       "example2@email.com"
			 *     ]
			 */
			additionalEmailIds?: string[]
			/**
			 * @description Additional phone numbers to receive notifications
			 * @example [
			 *       "+919876744444",
			 *       "+919876744445"
			 *     ]
			 */
			additionalPhoneNumbers?: string[]
			/**
			 * @description Additional WhatsApp numbers to receive notifications
			 * @example [
			 *       "+919876744444",
			 *       "+919876744445"
			 *     ]
			 */
			additionalWhatsappNumbers?: string[]
			/**
			 * @description Time schedules after which follow-up notifications are sent
			 * @example [
			 *       {
			 *         "timeOffset": 1,
			 *         "unit": "hours"
			 *       }
			 *     ]
			 */
			afterTime?: components['schemas']['SchedulesDTO'][]
			/**
			 * @description Time schedules before which reminder notifications are sent
			 * @example [
			 *       {
			 *         "timeOffset": 1,
			 *         "unit": "hours"
			 *       }
			 *     ]
			 */
			beforeTime?: components['schemas']['SchedulesDTO'][]
			/**
			 * @description Notification body content
			 * @example This is a test notification
			 */
			body?: string
			/**
			 * @description Channel: email, sms, whatsapp or inApp (in-app notification for users)
			 * @example email
			 * @enum {string}
			 */
			channel?: 'email' | 'inApp' | 'sms' | 'whatsapp'
			/**
			 * @description Whether the notification is deleted
			 * @example false
			 */
			deleted?: boolean
			/**
			 * @description Whether the notification is active
			 * @example true
			 */
			isActive?: boolean
			/**
			 * @description When it is sent. booked: an appointment becomes unconfirmed (new). confirmation: it becomes confirmed. cancellation: it is cancelled or marked invalid or no-show. reschedule: its time changes. reminder: before the appointment (beforeTime). followup: after it (afterTime). The visit-* types are for Field Services only.
			 * @example confirmation
			 * @enum {string}
			 */
			notificationType?:
				| 'booked'
				| 'confirmation'
				| 'cancellation'
				| 'reminder'
				| 'followup'
				| 'reschedule'
			/**
			 * @description Who receives it. contact: the booked contact. guest: the appointment's guests. assignedUser: the appointment's host. emails: the addresses in additionalEmailIds. phoneNumbers: the numbers in additionalPhoneNumbers (SMS or WhatsApp). business: service and rental notifications only. In-app notifications go to selectedUsers.
			 * @example contact
			 * @enum {string}
			 */
			receiverType?:
				| 'contact'
				| 'guest'
				| 'assignedUser'
				| 'emails'
				| 'phoneNumbers'
				| 'business'
			/**
			 * @description Selected user IDs for the notification
			 * @example [
			 *       "user1",
			 *       "user2"
			 *     ]
			 */
			selectedUsers?: string[]
			/**
			 * @description Notification subject line
			 * @example Test Notification
			 */
			subject?: string
			/**
			 * @description Template ID for the notification
			 * @example 0as9d8as0d
			 */
			templateId?: string
		}
		CalendarResourceByIdResponseDTO: {
			/**
			 * @description Calendar IDs
			 * @example [
			 *       "Jsj0xnlDDjw0SuvX1J13",
			 *       "oCM5feFC86FAAbcO7lJK"
			 *     ]
			 */
			calendarIds: string[]
			/**
			 * @description Capacity of the resource
			 * @example 85
			 */
			capacity?: number
			/**
			 * @description Description of the resource
			 * @example Spacious yoga studio
			 */
			description?: string
			/**
			 * @description Whether the resource is active
			 * @example true
			 */
			isActive: boolean
			/**
			 * @description Location ID of the resource
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			locationId: string
			/**
			 * @description Name of the resource
			 * @example yoga room
			 */
			name: string
			/**
			 * @description Indicates if the resource is out of service
			 * @example 0
			 */
			outOfService?: number
			/**
			 * @description Quantity of the resource
			 * @example 3
			 */
			quantity?: number
			/**
			 * @description Type of the calendar resource
			 * @example rooms
			 * @enum {string}
			 */
			resourceType: 'equipments' | 'rooms'
		}
		CalendarResourceResponseDTO: {
			/**
			 * @description Capacity of the resource
			 * @example 85
			 */
			capacity?: number
			/**
			 * @description Description of the resource
			 * @example Spacious yoga studio
			 */
			description?: string
			/**
			 * @description Whether the resource is active
			 * @example true
			 */
			isActive: boolean
			/**
			 * @description Location ID of the resource
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			locationId: string
			/**
			 * @description Name of the resource
			 * @example yoga room
			 */
			name: string
			/**
			 * @description Indicates if the resource is out of service
			 * @example 0
			 */
			outOfService?: number
			/**
			 * @description Quantity of the resource
			 * @example 3
			 */
			quantity?: number
			/**
			 * @description Type of the calendar resource
			 * @example rooms
			 * @enum {string}
			 */
			resourceType: 'equipments' | 'rooms'
		}
		CalendarsGetSuccessfulResponseDTO: {
			/**
			 * @description List of calendars
			 * @example [
			 *       {
			 *         "id": "0TkCdp9PfvLeWKYRRvIz",
			 *         "name": "test calendar",
			 *         "locationId": "ocQHyuzHvysMo5N5VsXc"
			 *       }
			 *     ]
			 */
			calendars?: components['schemas']['CalendarDTO'][]
		}
		CalendarUpdateDTO: {
			/**
			 * @description Alert email address
			 * @example alerts@example.com
			 */
			alertEmail?: string
			/**
			 * @description Minimum scheduling notice before a booking (unit: allowBookingAfterUnit). 0 = no minimum.
			 * @example 4
			 */
			allowBookingAfter?: number
			/**
			 * @description Unit for minimum scheduling notice
			 * @example days
			 * @enum {string}
			 */
			allowBookingAfterUnit?:
				| 'hours'
				| 'days'
				| 'weeks'
				| 'months'
				| 'mins'
			/**
			 * @description Booking window: how far ahead bookings are allowed (unit: allowBookingForUnit). 0 = no limit.
			 * @example 30
			 */
			allowBookingFor?: number
			/**
			 * @description Unit for controlling the duration for which booking would be allowed for
			 * @example days
			 * @enum {string}
			 */
			allowBookingForUnit?: 'days' | 'weeks' | 'months'
			/**
			 * @description Allow cancellation of appointments
			 * @example true
			 */
			allowCancellation?: boolean
			/**
			 * @description Allow rescheduling of appointments
			 * @example true
			 */
			allowReschedule?: boolean
			/**
			 * @deprecated
			 * @description Deprecated: use appointmentPerDay instead. Daily booking limit (unset = no limit).
			 * @example 8
			 */
			appoinmentPerDay?: number
			/**
			 * @deprecated
			 * @description Deprecated: use appointmentPerSlot instead. Maximum bookings per slot (per user)
			 * @example 1
			 */
			appoinmentPerSlot?: number
			/**
			 * @description Daily booking limit: appointments that can be booked per day. Unset = no limit; 0 allows none.
			 * @example 8
			 */
			appointmentPerDay?: number
			/**
			 * @description Maximum bookings per slot (per user)
			 * @example 1
			 */
			appointmentPerSlot?: number
			/**
			 * @description Auto-confirm appointments
			 * @example true
			 */
			autoConfirm?: boolean
			/**
			 * @deprecated
			 * @description While we will support this property for backward compatibility, it is recommended to use 'Availability' APIs instead.
			 * @example [
			 *       {
			 *         "id": "YWxwZHlrZmR5bnpnbHdu",
			 *         "date": "2023-09-24T00:00:00.000Z",
			 *         "hours": [
			 *           {
			 *             "openHour": 8,
			 *             "openMinute": 0,
			 *             "closeHour": 17,
			 *             "closeMinute": 0
			 *           }
			 *         ],
			 *         "deleted": false
			 *       }
			 *     ]
			 */
			availabilities?: components['schemas']['UpdateAvailability'][]
			/**
			 * @deprecated
			 * @description While we will support this property for backward compatibility, it is not required anymore.
			 * @example 0
			 * @enum {number}
			 */
			availabilityType?: 0 | 1
			/**
			 * @description Calendar cover image URL
			 * @example https://path-to-image.com
			 */
			calendarCoverImage?: string
			/**
			 * @description Consent label text
			 * @example I confirm that I want to receive content from this company using any contact information I provide.
			 */
			consentLabel?: string
			/**
			 * @description Calendar description
			 * @example this is used for testing
			 */
			description?: string
			/**
			 * @description Enable recurring appointments for the calendars. Please note that only one member should be added in the calendar to enable this
			 * @default false
			 * @example false
			 */
			enableRecurring: boolean
			/**
			 * @description Color for calendar events in hex format
			 * @default #039be5
			 * @example #039BE5
			 */
			eventColor: string
			/**
			 * @description Title for calendar events
			 * @example {{contact.name}}
			 */
			eventTitle?: string
			/**
			 * @description Event type for round robin distribution
			 * @example RoundRobin_OptimizeForAvailability
			 * @enum {string}
			 */
			eventType?:
				| 'RoundRobin_OptimizeForAvailability'
				| 'RoundRobin_OptimizeForEqualDistribution'
			/**
			 * @description Form ID to be used for booking
			 * @example YlWd2wuCAZQzh2cH1fVZ
			 */
			formId?: string
			/**
			 * @description Redirect URL after form submission
			 * @example https://example.com/thank-you
			 */
			formSubmitRedirectURL?: string
			/**
			 * @description Thank you message displayed after form submission
			 * @example Thank you for booking!
			 */
			formSubmitThanksMessage?: string
			/**
			 * @description Action after form submission
			 * @default ThankYouMessage
			 * @example ThankYouMessage
			 * @enum {string}
			 */
			formSubmitType: 'RedirectURL' | 'ThankYouMessage'
			/**
			 * @description Send Google invitation emails
			 * @example true
			 */
			googleInvitationEmails?: boolean
			/**
			 * @description Group Id
			 * @example BqTwX8QFwXzpegMve9EQ
			 */
			groupId?: string
			/**
			 * @description Type of guest allowed
			 * @example count_only
			 * @enum {string}
			 */
			guestType?: 'count_only' | 'collect_detail'
			/**
			 * @description Whether the calendar is active
			 * @example true
			 */
			isActive?: boolean
			/**
			 * @description Whether payment mode is live
			 * @example false
			 */
			isLivePaymentMode?: boolean
			/**
			 * @description Meeting location configuration for event calendar
			 * @example [
			 *       {
			 *         "kind": "custom",
			 *         "location": "https://meet.google.com/abc-def"
			 *       }
			 *     ]
			 */
			locationConfigurations?: components['schemas']['LocationConfiguration'][]
			/**
			 * @description Look Busy Configuration
			 * @example {
			 *       "enabled": true,
			 *       "lookBusyPercentage": 50
			 *     }
			 */
			lookBusyConfig?: components['schemas']['LookBusyConfiguration']
			/**
			 * @deprecated
			 * @description 🚨 Deprecated! Use `locationConfigurations.location` or `teamMembers[].locationConfigurations.location` instead.
			 */
			readonly meetingLocation?: string
			/**
			 * @description Calendar name
			 * @example test calendar
			 */
			name?: string
			/**
			 * @description Notes for the calendar
			 * @example Please arrive 10 minutes early.
			 */
			notes?: string
			/**
			 * @deprecated
			 * @description 🚨 Deprecated! Please use 'Calendar Notifications APIs' instead.
			 */
			notifications?: components['schemas']['CalendarNotification'][]
			/**
			 * @deprecated
			 * @description While we will support this property for backward compatibility, it is recommended to use 'Availability' APIs instead.
			 * @example [
			 *       {
			 *         "daysOfTheWeek": [
			 *           1,
			 *           2,
			 *           3,
			 *           4,
			 *           5
			 *         ],
			 *         "hours": [
			 *           {
			 *             "openHour": 8,
			 *             "openMinute": 0,
			 *             "closeHour": 17,
			 *             "closeMinute": 0
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			openHours?: components['schemas']['OpenHour'][]
			/**
			 * @description Facebook Pixel ID for tracking
			 * @example 1234567890
			 */
			pixelId?: string
			/**
			 * @description Buffer before each meeting: extra time blocked before an appointment, to get ready. Unit: preBufferUnit.
			 * @example 10
			 */
			preBuffer?: number
			/**
			 * @description Unit for pre-buffer.
			 * @example mins
			 * @enum {string}
			 */
			preBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Recurring appointment configuration
			 * @example {
			 *       "freq": "WEEKLY",
			 *       "count": 4,
			 *       "bookingOption": "skip",
			 *       "bookingOverlapDefaultStatus": "confirmed"
			 *     }
			 */
			recurring?: components['schemas']['Recurring']
			/**
			 * @description Assign contact to team member on booking
			 * @example true
			 */
			shouldAssignContactToTeamMember?: boolean
			/**
			 * @description Send alert emails to assigned team member
			 * @example false
			 */
			shouldSendAlertEmailsToAssignedMember?: boolean
			/**
			 * @description Skip assigning contact if contact already exists
			 * @example false
			 */
			shouldSkipAssigningContactForExisting?: boolean
			/**
			 * @description Buffer after each meeting: extra time blocked after an appointment, to wrap up. Unit: slotBufferUnit.
			 * @example 15
			 */
			slotBuffer?: number
			/**
			 * @description This controls the duration of the meeting
			 * @default 30
			 * @example 30
			 */
			slotDuration: number
			/**
			 * @description Unit for slot duration.
			 * @example mins
			 * @enum {string}
			 */
			slotDurationUnit?: 'mins' | 'hours'
			/**
			 * @description Slot interval reflects the amount of time the between booking slots that will be shown in the calendar.
			 * @default 30
			 * @example 30
			 */
			slotInterval: number
			/**
			 * @description Unit for slot interval.
			 * @example mins
			 * @enum {string}
			 */
			slotIntervalUnit?: 'mins' | 'hours'
			/**
			 * @description Legacy calendar slug. The booking page does not read it: set widgetSlug to change the booking link.
			 * @example test1
			 */
			slug?: string
			/**
			 * @description Enable sticky contact assignment
			 * @example true
			 */
			stickyContact?: boolean
			/**
			 * @description Team members are required for calendars of type: Round Robin, Collective, Class, Service. Personal calendar must have exactly one team member. On update this replaces the whole list. Collective calendars: every update must include teamMembers, with at least one host isPrimary: true.
			 * @example [
			 *       {
			 *         "userId": "ocQHyuzHvysMo5N5VsXc",
			 *         "priority": 0.5,
			 *         "isPrimary": true
			 *       }
			 *     ]
			 */
			teamMembers?: components['schemas']['TeamMember'][]
			/**
			 * @description Booking link slug: the booking page URL ends with /widget/bookings/{widgetSlug}. Must be unique.
			 * @example test1
			 */
			widgetSlug?: string
			/**
			 * @description Calendar widget type. Choose "default" for "neo" and "classic" for "classic" layout.
			 * @default classic
			 * @example classic
			 * @enum {string}
			 */
			widgetType: 'default' | 'classic'
		}
		CreateBookingServiceDTO: {
			/**
			 * @description Add-ons
			 * @example [
			 *       {
			 *         "id": "6985f6dfacf123513228d384"
			 *       }
			 *     ]
			 */
			addOns?: components['schemas']['ServiceAddOnDTO'][]
			/**
			 * @description Service ID
			 * @example a3b4c5d6e7f8901234567890
			 */
			id: string
			/**
			 * @description Position
			 * @example 0
			 */
			position?: number
			/**
			 * @description Staff ID
			 * @example 8MkU36Wps2w5bRbuGtw3
			 */
			staffId?: string
		}
		CreateCalendarNotificationDTO: {
			/**
			 * @description Additional email addresses to receive notifications.
			 * @example [
			 *       "example1@email.com",
			 *       "example2@email.com"
			 *     ]
			 */
			additionalEmailIds?: string[]
			/**
			 * @description Additional phone numbers to receive notifications.
			 * @example [
			 *       "+919876744444",
			 *       "+919876744445"
			 *     ]
			 */
			additionalPhoneNumbers?: string[]
			/**
			 * @description When to send a followup: up to 3 entries, each a separate send after the appointment ends. Only for notificationType followup.
			 * @example [
			 *       {
			 *         "timeOffset": 1,
			 *         "unit": "hours"
			 *       }
			 *     ]
			 */
			afterTime?: components['schemas']['SchedulesDTO'][]
			/**
			 * @description When to send a reminder: up to 3 entries, each a separate send before the appointment starts. Only for notificationType reminder.
			 * @example [
			 *       {
			 *         "timeOffset": 1,
			 *         "unit": "hours"
			 *       }
			 *     ]
			 */
			beforeTime?: components['schemas']['SchedulesDTO'][]
			/**
			 * @description Message body for email or SMS. Not used for WhatsApp (templateId) or in-app notifications.
			 * @example Your appointment has been confirmed.
			 */
			body?: string
			/**
			 * @description Channel: email, sms, whatsapp or inApp (in-app notification for users)
			 * @example email
			 * @enum {string}
			 */
			channel: 'email' | 'inApp' | 'sms' | 'whatsapp'
			/**
			 * @description from address for email notification
			 * @example notifications@example.com
			 */
			fromAddress?: string
			/**
			 * @description from name for email/sms notification
			 * @example Acme Scheduling
			 */
			fromName?: string
			/**
			 * @description from number for sms notification
			 * @example +15551234567
			 */
			fromNumber?: string
			/**
			 * @description Is the notification active
			 * @default true
			 * @example true
			 */
			isActive: boolean
			/**
			 * @description When it is sent. booked: an appointment becomes unconfirmed (new). confirmation: it becomes confirmed. cancellation: it is cancelled or marked invalid or no-show. reschedule: its time changes. reminder: before the appointment (beforeTime). followup: after it (afterTime). The visit-* types are for Field Services only.
			 * @example confirmation
			 * @enum {string}
			 */
			notificationType:
				| 'booked'
				| 'confirmation'
				| 'cancellation'
				| 'reminder'
				| 'followup'
				| 'reschedule'
			/**
			 * @description Who receives it. contact: the booked contact. guest: the appointment's guests. assignedUser: the appointment's host. emails: the addresses in additionalEmailIds. phoneNumbers: the numbers in additionalPhoneNumbers (SMS or WhatsApp). business: service and rental notifications only. In-app notifications go to selectedUsers.
			 * @example user
			 * @enum {string}
			 */
			receiverType:
				| 'contact'
				| 'guest'
				| 'assignedUser'
				| 'emails'
				| 'phoneNumbers'
				| 'business'
			/**
			 * @description Selected users for in-App and business email notifications. Supports user IDs and special keyword "sub_account_admin"
			 * @example [
			 *       "userId1",
			 *       "userId2",
			 *       "sub_account_admin"
			 *     ]
			 */
			selectedUsers?: string[]
			/**
			 * @description Email subject. Used only when body is set too: an email with a subject but no body sends the default subject and body. Not used for SMS, WhatsApp or in-app notifications.
			 * @example Appointment Confirmation
			 */
			subject?: string
			/**
			 * @description Template id: an email template (used instead of subject and body), or the WhatsApp template for whatsapp.
			 * @example MwPcayliwcdoUFzvbTok
			 */
			templateId?: string
		}
		CreateCalendarResourceDTO: {
			/**
			 * @description Service calendar IDs to be mapped with the resource.
			 *
			 *         One equipment can only be mapped with one service calendar.
			 *
			 *     One room can be mapped with multiple service calendars.
			 * @example [
			 *       "Jsj0xnlDDjw0SuvX1J13"
			 *     ]
			 */
			calendarIds: string[]
			/**
			 * @description Capacity of the room.
			 * @example 20
			 */
			capacity: number
			/**
			 * @description Description of the calendar resource
			 * @example Main conference room projector
			 */
			description: string
			/**
			 * @description Location ID
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			locationId: string
			/**
			 * @description Name of the calendar resource
			 * @example Projector
			 */
			name: string
			/**
			 * @description Quantity of the out of service equipment.
			 * @example 1
			 */
			outOfService: number
			/**
			 * @description Quantity of the equipment.
			 * @example 5
			 */
			quantity: number
		}
		CreatedOrUpdatedBy: {
			/**
			 * @description Where it was booked or last changed, e.g. third_party (an app using the public API), booking_widget, calendar_page, appointments_page, mobile_app, workflow, google_calendar.
			 * @example third_party
			 */
			source: string
			/**
			 * @description The ID of the user who created or updated the appointment
			 * @example 7NkT25Vor1v4aQatFsv2
			 */
			userId?: string
		}
		CreateEventCalendarScheduleDTO: {
			/**
			 * @description The full set of rules: one wday rule per working day, plus date rules for dates that differ. A weekday with no rule is unavailable.
			 * @example [
			 *       {
			 *         "type": "wday",
			 *         "day": "monday",
			 *         "intervals": [
			 *           {
			 *             "from": "09:00",
			 *             "to": "17:00"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			rules: components['schemas']['ScheduleRuleDTO'][]
			/**
			 * @description Timezone for the schedule (IANA timezone identifier)
			 * @example America/New_York
			 */
			timezone: string
		}
		CreateOrUpdateServiceBookingResponseDTO: {
			/**
			 * @description Booking ID
			 * @example 7NkT25Vor1v4aQatFsv2
			 */
			bookingId: string
			/**
			 * @description Contact ID
			 * @example 9NkT25Vor1v4aQatFsv2
			 */
			contactId: string
			/**
			 * @description Booking booked by metadata
			 * @example {
			 *       "userId": "7NkT25Vor1v4aQatFsv2",
			 *       "source": "public_api"
			 *     }
			 */
			createdBy: components['schemas']['CreatedOrUpdatedBy']
			/**
			 * @description Date Added
			 * @example 2023-09-25T16:00:00+05:30
			 */
			dateAdded: string
			/**
			 * @description Date Updated
			 * @example 2023-09-25T16:00:00+05:30
			 */
			dateUpdated: string
			/**
			 * @description Tells if the booking is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description End Time
			 * @example 2023-09-25T16:30:00+05:30
			 */
			endTime: string
			/**
			 * @description Location ID
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			locationId: string
			/**
			 * @description Meeting Location (If service location is an ask the booker, then the meeting location is used for the booking)
			 * @example 123 Main St, Anytown, USA
			 */
			meetingLocation?: string
			/**
			 * @description Optional informative or warning messages (e.g. meeting location ignored for non-ask-booker locations)
			 * @example [
			 *       "Meeting location is not supported for the selected service location and has been ignored."
			 *     ]
			 */
			messages?: unknown[][]
			/**
			 * @description Service Location ID
			 * @example 65e5f6dfacf123513228d384
			 */
			serviceLocationId: string
			/**
			 * @description Services
			 * @example [
			 *       {
			 *         "id": "68e5f6dfacf123513228d384",
			 *         "serviceCategoryId": "3c4d5e6f7890123456789abc",
			 *         "serviceStaffId": "7NkT25Vor1v4aQatFsv2",
			 *         "serviceStartTime": "2023-09-25T16:00:00+05:30",
			 *         "serviceEndTime": "2023-09-25T16:30:00+05:30"
			 *       }
			 *     ]
			 */
			services: components['schemas']['ServiceDTO'][]
			/**
			 * @description Start Time
			 * @example 2023-09-25T16:00:00+05:30
			 */
			startTime: string
			/**
			 * @description Status
			 * @example confirmed
			 */
			status: string
			/**
			 * @description Timezone
			 * @example America/New_York
			 */
			timezone: string
			/**
			 * @description Service Booking Title
			 * @example John Doe - Hair Styling
			 */
			title: string
		}
		CreatePublicServiceBookingDTO: {
			/**
			 * @description Contact ID
			 * @example 9NkT25Vor1v4aQatFsv2
			 */
			contactId: string
			/**
			 * @description End Time
			 * @example 2023-09-25T16:30:00+05:30
			 */
			endTime: string
			/**
			 * @description Location ID
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			locationId: string
			/**
			 * @description Meeting Location (If service location is an ask the booker, then the meeting location is required)
			 * @example 123 Main St, Anytown, USA
			 */
			meetingLocation?: string
			/**
			 * @description Service Location ID (If not provided, then the default service location will be used)
			 * @example 65e5f6dfacf123513228d384
			 */
			serviceLocationId?: string
			/**
			 * @description Services
			 * @example [
			 *       {
			 *         "id": "a3b4c5d6e7f8901234567890",
			 *         "staffId": "8MkU36Wps2w5bRbuGtw3"
			 *       }
			 *     ]
			 */
			services: components['schemas']['CreateBookingServiceDTO'][]
			/**
			 * @description Start Time
			 * @example 2021-06-23T03:30:00+05:30
			 */
			startTime: string
			/**
			 * @description Status. (If not provided, the status configured in Service Global Settings will be used.)
			 * @example confirmed
			 * @enum {string}
			 */
			status?: 'confirmed' | 'new'
			/**
			 * @description Timezone
			 * @example America/New_York
			 */
			timezone: string
			/**
			 * @description Service Booking Title
			 * @example Service Appointment
			 */
			title?: string
		}
		CreateScheduleDTO: {
			/**
			 * @description Calendars these hours apply to. Each must be a non-event calendar with this user on its team. One schedule can apply to several calendars: changing it changes all of them.
			 * @example [
			 *       "WvVX9LpvlBO6K506xLbp",
			 *       "XyZ8MnQrStUvWxYzAbCdEf"
			 *     ]
			 */
			calendarIds?: string[]
			/**
			 * @description Location ID where this schedule applies
			 * @example IkqiJlXJ7o9h61tCHHod
			 */
			locationId: string
			/**
			 * @description Human-readable name for the schedule
			 * @example Business Hours Schedule
			 */
			name: string
			/**
			 * @description The full set of rules: one wday rule per working day, plus date rules for dates that differ. A weekday with no rule is unavailable.
			 * @example [
			 *       {
			 *         "type": "wday",
			 *         "day": "monday",
			 *         "intervals": [
			 *           {
			 *             "from": "09:00",
			 *             "to": "17:00"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			rules?: components['schemas']['ScheduleRuleDTO'][]
			/**
			 * @description Timezone for the schedule (IANA timezone identifier)
			 * @example America/New_York
			 */
			timezone: string
			/**
			 * @description The user whose working hours these are (a host of the calendars in calendarIds)
			 * @example IkqiJlXJ7o9h61tCHHod
			 */
			userId: string
		}
		CreateServiceDTO: {
			/**
			 * @description Service cover image URL
			 * @example https://example.com/cover.jpg
			 */
			coverImage?: string
			/**
			 * @description Service description
			 * @example Full hair styling session
			 */
			description?: string
			/**
			 * @description Service event color (hex)
			 * @example #66C61C
			 */
			eventColor?: string
			/**
			 * @description Custom form ID (will be used to display the custom form on the booking page, if only one service is selected)
			 * @example 65e5f6dfacf123513228d390
			 */
			formId?: string
			/**
			 * @description Whether service is private (not shown publicly)
			 * @example false
			 */
			isPrivate?: boolean
			/**
			 * @description Location ID
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			locationId: string
			/**
			 * @description Service name
			 * @example Hair Styling
			 */
			name: string
			/**
			 * @description Payment details (default amount is 0, currency configured in Service Global Settings is used.)
			 * @example {
			 *       "amount": 50,
			 *       "deposit": 20,
			 *       "depositType": "amount"
			 *     }
			 */
			payment?: components['schemas']['PaymentDTO']
			/**
			 * @description Post-buffer: Additional time that can be added after an appointment, allowing for extra time to wrap up
			 * @example 15
			 */
			postBuffer?: number
			/**
			 * @description Post-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			postBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Pre-Buffer is additional time that can be added before an appointment, allowing for extra time to get ready
			 * @example 10
			 */
			preBuffer?: number
			/**
			 * @description Pre-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			preBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Service category ID (uses default category if not provided)
			 * @example 65e5f6dfacf123513228d381
			 */
			serviceCategoryId?: string
			/**
			 * @description This controls the duration of the appointment
			 * @example 30
			 */
			serviceDuration?: number
			/**
			 * @description Duration unit
			 * @example mins
			 * @enum {string}
			 */
			serviceDurationUnit?: 'mins' | 'hours'
			/**
			 * @description Unique URL-friendly identifier
			 * @example hair-styling
			 */
			slug: string
			/**
			 * @description Assigned staff members (at least one required)
			 * @example [
			 *       {
			 *         "id": "65e5f6dfacf123513228d384"
			 *       }
			 *     ]
			 */
			staff: components['schemas']['StaffDTO'][]
			/**
			 * @description Service variations (pass empty array for no variations)
			 * @example [
			 *       {
			 *         "name": "Standard Haircut",
			 *         "serviceDuration": 30,
			 *         "payment": {
			 *           "amount": 50
			 *         }
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['CreateServiceVariationDTO'][]
		}
		CreateServiceLocationDTO: {
			/**
			 * @description Use a full street address when locationType is offline. Use a user-facing label when locationType is ask_booker.
			 * @example 789 5th Avenue, Floor 3, New York, NY 10022 / Home Service
			 */
			address?: string
			/**
			 * @description URL of the cover image for this service location
			 * @example https://storage.example.com/locations/midtown-therapy-studio/cover.jpg
			 */
			coverImage?: string
			/**
			 * @description Location ID
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			locationId: string
			/**
			 * @description Location type
			 * @example offline
			 * @enum {string}
			 */
			locationType?: 'offline' | 'ask_booker'
			/**
			 * @description Location name
			 * @example Midtown Therapy Studio
			 */
			name: string
			/**
			 * @description Phone number
			 * @example +1-212-555-0174
			 */
			phone?: string
			/**
			 * @description URL-friendly slug identifier
			 * @example midtown-therapy-studio
			 */
			slug: string
		}
		CreateServiceVariationDTO: {
			/**
			 * @description Variation name
			 * @example Standard Haircut
			 */
			name: string
			/**
			 * @description Payment details
			 * @example {
			 *       "amount": 50,
			 *       "deposit": 20,
			 *       "depositType": "amount"
			 *     }
			 */
			payment?: components['schemas']['PaymentDTO']
			/**
			 * @description Post-buffer: Additional time that can be added after an appointment, allowing for extra time to wrap up
			 * @example 15
			 */
			postBuffer?: number
			/**
			 * @description Post-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			postBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Pre-Buffer is additional time that can be added before an appointment, allowing for extra time to get ready
			 * @example 10
			 */
			preBuffer?: number
			/**
			 * @description Pre-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			preBufferUnit?: 'mins' | 'hours'
			/**
			 * @description This controls the duration of the appointment
			 * @example 30
			 */
			serviceDuration?: number
			/**
			 * @description Duration unit
			 * @example mins
			 * @enum {string}
			 */
			serviceDurationUnit?: 'mins' | 'hours'
		}
		DeleteAppointmentSchema: Record<string, never>
		DeleteEventSuccessfulResponseDto: {
			/**
			 * @description Whether the event was successfully deleted
			 * @example true
			 */
			succeeded?: boolean
		}
		DeleteNoteSuccessfulResponseDto: {
			/**
			 * @description Whether the note was successfully deleted
			 * @example true
			 */
			success?: boolean
		}
		DeleteServiceBookingResponseDTO: {
			/**
			 * @description Response message
			 * @example Service booking deleted successfully
			 */
			message: string
			/**
			 * @description Indicates if the deletion was successful
			 * @example true
			 */
			success: boolean
		}
		DeleteServiceLocationResponseDTO: {
			/**
			 * @description Success message
			 * @example Service deleted successfully
			 */
			message?: string
			/**
			 * @description Success
			 * @example true
			 */
			success: boolean
		}
		DeleteServiceResponseDTO: {
			/**
			 * @description Success message
			 * @example Service deleted successfully
			 */
			message?: string
			/**
			 * @description Success
			 * @example true
			 */
			success: boolean
		}
		EventCalendarScheduleResponseDTO: {
			/**
			 * @description Calendar ID associated with the schedule
			 * @example WvVX9LpvlBO6K506xLbp
			 */
			calendarId: string
			/**
			 * @description Information about who created the schedule
			 * @example 2023-01-15T10:30:00.000Z
			 */
			dateAdded?: string
			/**
			 * @description Information about who last updated the schedule
			 * @example 2023-01-20T14:45:00.000Z
			 */
			dateUpdated?: string
			/**
			 * @description The full set of rules: one wday rule per working day, plus date rules for dates that differ. A weekday with no rule is unavailable.
			 * @example [
			 *       {
			 *         "type": "weekday",
			 *         "day": "monday",
			 *         "intervals": [
			 *           {
			 *             "from": "09:00",
			 *             "to": "17:00"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			rules: components['schemas']['ScheduleRuleDTO'][]
			/**
			 * @description Timezone for the schedule (IANA timezone identifier)
			 * @example America/New_York
			 */
			timezone: string
		}
		EventCalendarScheduleWrapperDTO: {
			/**
			 * @description The event calendar schedule
			 * @example {
			 *       "timezone": "America/New_York",
			 *       "rules": [
			 *         {
			 *           "type": "weekday",
			 *           "day": "monday",
			 *           "intervals": [
			 *             {
			 *               "from": "09:00",
			 *               "to": "17:00"
			 *             }
			 *           ]
			 *         }
			 *       ],
			 *       "calendarId": "WvVX9LpvlBO6K506xLbp"
			 *     }
			 */
			schedule: components['schemas']['EventCalendarScheduleResponseDTO']
		}
		GetAllSchedulesResponseDTO: {
			/**
			 * @description Array of schedules
			 * @example [
			 *       {
			 *         "id": "IkqiJlXJ7o9h61tCHHod",
			 *         "name": "Business Hours Schedule",
			 *         "locationId": "ocQHyuzHvysMo5N5VsXc"
			 *       }
			 *     ]
			 */
			schedules: components['schemas']['ScheduleObjectResponseDTO'][]
		}
		GetCalendarEventsSuccessfulResponseDTO: {
			/**
			 * @description List of calendar events
			 * @example [
			 *       {
			 *         "id": "ocQHyuzHvysMo5N5VsXc",
			 *         "calendarId": "CVokAlI8fgw4WjWoC3IS",
			 *         "title": "Appointment with John"
			 *       }
			 *     ]
			 */
			events?: components['schemas']['CalendarEventDTO'][]
		}
		GetCalendarEventSuccessfulResponseDTO: {
			/**
			 * @description Calendar event object
			 * @example {
			 *       "id": "ocQHyuzHvysMo5N5VsXc",
			 *       "calendarId": "CVokAlI8fgw4WjWoC3IS",
			 *       "title": "Appointment with John"
			 *     }
			 */
			event?: components['schemas']['CalendarEventDTO']
		}
		GetCreateUpdateNoteSuccessfulResponseDto: {
			/**
			 * @description The created or updated note
			 * @example {
			 *       "id": "HGPcayliwcdoUFzvbTok",
			 *       "body": "Client asked to move the follow-up to next Tuesday.",
			 *       "userId": "TUcmRxWrjqzJS8EjkxNK"
			 *     }
			 */
			note?: components['schemas']['GetNoteSchema']
		}
		GetNoteSchema: {
			/**
			 * @description Note body content
			 * @example Client asked to move the follow-up to next Tuesday.
			 */
			body?: string
			/**
			 * @description Contact ID associated with the note
			 * @example TUcmRxWrjqzJS8EjkxNK
			 */
			contactId?: string
			/**
			 * @description User who created the note
			 * @example {
			 *       "id": "TUcmRxWr",
			 *       "name": "John Doe"
			 *     }
			 */
			createdBy?: components['schemas']['NoteCreatedBySchema']
			/**
			 * @description Date the note was added
			 * @example 2021-07-08T12:02:11.285Z
			 */
			dateAdded?: string
			/**
			 * @description Note ID
			 * @example HGPcayliwcdoUFzvbTok
			 */
			id?: string
			/**
			 * @description User ID of the note author
			 * @example TUcmRxWrjqzJS8EjkxNK
			 */
			userId?: string
		}
		GetNotesListSuccessfulResponseDto: {
			/**
			 * @description Whether more notes are available
			 * @example true
			 */
			hasMore?: boolean
			/**
			 * @description List of appointment notes
			 * @example [
			 *       {
			 *         "id": "HGPcayliwcdoUFzvbTok",
			 *         "body": "Client asked to move the follow-up to next Tuesday.",
			 *         "userId": "TUcmRxWrjqzJS8EjkxNK"
			 *       }
			 *     ]
			 */
			notes?: components['schemas']['GetNoteSchema'][]
		}
		GroupCreateDTO: {
			/**
			 * @description Group description. Required: send an empty string for none.
			 * @example group description
			 */
			description: string
			/**
			 * @description Whether the group is active. To enable or disable a group later, use Disable Group.
			 * @example true
			 */
			isActive?: boolean
			/**
			 * @description Location ID
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			locationId: string
			/**
			 * @description Group name
			 * @example group a
			 */
			name: string
			/**
			 * @description The group's booking link slug: lowercase letters, numbers and hyphens. Slugs are unique across all sub-accounts: a taken slug returns 400 "Group slug is already taken", so check it with Validate group slug first.
			 * @example 15-mins
			 */
			slug: string
		}
		GroupCreateSuccessfulResponseDTO: {
			/**
			 * @description The created group object
			 * @example {
			 *       "locationId": "ocQHyuzHvysMo5N5VsXc",
			 *       "name": "group a",
			 *       "slug": "15-mins"
			 *     }
			 */
			group?: components['schemas']['GroupDTO']
		}
		GroupDTO: {
			/**
			 * @description Group description. Required: send an empty string for none.
			 * @example group description
			 */
			description: string
			/**
			 * @description Group ID
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			id?: string
			/**
			 * @description Whether the group is active. To enable or disable a group later, use Disable Group.
			 * @example true
			 */
			isActive?: boolean
			/**
			 * @description Location ID
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			locationId: string
			/**
			 * @description Group name
			 * @example group a
			 */
			name: string
			/**
			 * @description The group's booking link slug: lowercase letters, numbers and hyphens. Slugs are unique across all sub-accounts: a taken slug returns 400 "Group slug is already taken", so check it with Validate group slug first.
			 * @example 15-mins
			 */
			slug: string
		}
		GroupStatusUpdateParams: {
			/**
			 * @description true enables the group, false disables it. Every calendar in the group is enabled or disabled with it.
			 * @example true
			 */
			isActive: boolean
		}
		GroupSuccessfulResponseDTO: {
			/**
			 * @description Success
			 * @example true
			 */
			success?: boolean
		}
		GroupUpdateDTO: {
			/**
			 * @description Group description. Leave out to keep it; an empty string also keeps it.
			 * @example group description
			 */
			description?: string
			/**
			 * @description Group name. Leave out to keep it.
			 * @example group a
			 */
			name?: string
			/**
			 * @description The group's booking link slug. Leave out to keep it. A new slug must be lowercase letters, numbers and hyphens (422 otherwise). Slugs are unique across all sub-accounts: a taken slug returns 400 "Group slug is already taken", so check it with Validate group slug first.
			 * @example 15-mins
			 */
			slug?: string
		}
		Hour: {
			/**
			 * @description Closing hour (0-23)
			 * @example 17
			 */
			closeHour: number
			/**
			 * @description Closing minute (0-59)
			 * @example 0
			 */
			closeMinute: number
			/**
			 * @description Opening hour (0-23)
			 * @example 8
			 */
			openHour: number
			/**
			 * @description Opening minute (0-59)
			 * @example 0
			 */
			openMinute: number
		}
		LocationConfiguration: {
			/**
			 * @description Type of meeting location. zoom_conference/google_conference/ms_teams_conference is not supported in event calendar type
			 * @example custom
			 * @enum {string}
			 */
			kind:
				| 'custom'
				| 'zoom_conference'
				| 'google_conference'
				| 'inbound_call'
				| 'outbound_call'
				| 'physical'
				| 'booker'
				| 'ms_teams_conference'
			/**
			 * @description Address for meeting location. Not applicable on "zoom_conference", "google_conference" and "ms_teams_conference" kind
			 * @example https://meet.google.com/abc-def
			 * @example +14455550132
			 * @example http://meet.google.com/your-meeting-location
			 */
			location?: string
		}
		LocationConfigurationResponse: {
			/**
			 * @description Type of meeting location. zoom_conference/google_conference/ms_teams_conference is not supported in event calendar type
			 * @example custom
			 * @enum {string}
			 */
			kind:
				| 'custom'
				| 'zoom_conference'
				| 'google_conference'
				| 'inbound_call'
				| 'outbound_call'
				| 'physical'
				| 'booker'
				| 'ms_teams_conference'
			/**
			 * @description Address for meeting location. Not applicable on "zoom_conference", "google_conference" and "ms_teams_conference" kind
			 * @example https://meet.google.com/abc-def
			 * @example +14455550132
			 * @example http://meet.google.com/your-meeting-location
			 */
			location?: string
			/**
			 * @description Unique ID used to select a specific meeting location
			 * @example my_conference_id
			 */
			meetingId?: string
		}
		LookBusyConfiguration: {
			/**
			 * @description Apply Look Busy
			 * @default false
			 * @example true
			 */
			enabled: boolean
			/**
			 * @description Percentage of slots that will be hidden
			 * @example 50
			 */
			lookBusyPercentage: number
			/**
			 * @deprecated
			 * @description Percentage of slots that will be hidden (deprecated, use lookBusyPercentage)
			 * @example 50
			 */
			LookBusyPercentage?: number
		}
		NoteCreatedBySchema: {
			/**
			 * @description ID of the user who created the note
			 * @example TUcmRxWr
			 */
			id?: string
			/**
			 * @description Name of the user who created the note
			 * @example John Doe
			 */
			name?: string
		}
		NotesDTO: {
			/**
			 * @description Note body
			 * @example Client asked to move the follow-up to next Tuesday.
			 */
			body: string
			/**
			 * @description User ID of the note author. Send it to attribute the note: public API tokens carry no user, so without it the note has no author.
			 * @example GCs5KuzPqTls7vWclkEV
			 */
			userId?: string
		}
		OpenHour: {
			/**
			 * @description Days of the week (0=Sun, 6=Sat)
			 * @example [
			 *       1,
			 *       2,
			 *       3,
			 *       4,
			 *       5
			 *     ]
			 */
			daysOfTheWeek: number[]
			/**
			 * @description Open hours for the specified days
			 * @example [
			 *       {
			 *         "openHour": 8,
			 *         "openMinute": 0,
			 *         "closeHour": 17,
			 *         "closeMinute": 0
			 *       }
			 *     ]
			 */
			hours: components['schemas']['Hour'][]
		}
		PaymentDTO: {
			/**
			 * @description Service price
			 * @example 50
			 */
			amount?: number
			/**
			 * @description Deposit amount or percentage value
			 * @example 20
			 */
			deposit?: number
			/**
			 * @description Deposit type
			 * @example amount
			 * @enum {string}
			 */
			depositType?: 'percentage' | 'amount'
		}
		Recurring: {
			/**
			 * @description This setting contols what to do incase a recurring slot is unavailable
			 * @example skip
			 * @enum {string}
			 */
			bookingOption?: 'skip' | 'continue' | 'book_next'
			/**
			 * @description This setting contols what to do incase a recurring slot is unavailable
			 * @example confirmed
			 * @enum {string}
			 */
			bookingOverlapDefaultStatus?: 'confirmed' | 'new'
			/**
			 * @description Number of recurrences
			 * @example 4
			 */
			count?: number
			/**
			 * @description Frequency of recurrence
			 * @example WEEKLY
			 * @enum {string}
			 */
			freq?: 'DAILY' | 'WEEKLY' | 'MONTHLY'
		}
		ResourceDeleteResponseDTO: {
			/**
			 * @description Success
			 * @example true
			 */
			success?: boolean
		}
		ScheduleIntervalDTO: {
			/**
			 * @description Start time, HH:MM 24-hour, in the schedule timezone
			 * @example 09:00
			 */
			from: string
			/**
			 * @description End time, HH:MM 24-hour, in the schedule timezone; after the start (00:00 = midnight)
			 * @example 17:00
			 */
			to: string
		}
		ScheduleObjectResponseDTO: {
			/**
			 * @description Calendars these hours apply to. Each must be a non-event calendar with this user on its team. One schedule can apply to several calendars: changing it changes all of them.
			 * @example [
			 *       "WvVX9LpvlBO6K506xLbp"
			 *     ]
			 */
			calendarIds?: string[]
			/**
			 * @description ISO date string when the schedule was created
			 * @example 2023-01-15T10:30:00.000Z
			 */
			dateAdded: string
			/**
			 * @description ISO date string when the schedule was last updated
			 * @example 2023-01-20T14:45:00.000Z
			 */
			dateUpdated: string
			/**
			 * @description Whether the schedule has been deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Unique identifier for the schedule
			 * @example IkqiJlXJ7o9h61tCHHod
			 */
			id: string
			/**
			 * @description Location ID where this schedule applies
			 * @example IkqiJlXJ7o9h61tCHHod
			 */
			locationId: string
			/**
			 * @description Human-readable name for the schedule
			 * @example Business Hours Schedule
			 */
			name: string
			/**
			 * @description The full set of rules: one wday rule per working day, plus date rules for dates that differ. A weekday with no rule is unavailable.
			 * @example [
			 *       {
			 *         "type": "weekday",
			 *         "day": "monday",
			 *         "intervals": [
			 *           {
			 *             "from": "09:00",
			 *             "to": "17:00"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			rules: components['schemas']['ScheduleRuleDTO'][]
			/**
			 * @description Timezone for the schedule (IANA timezone identifier)
			 * @example America/New_York
			 */
			timezone: string
			/**
			 * @description The user whose working hours these are (a host of the calendars in calendarIds)
			 * @example IkqiJlXJ7o9h61tCHHod
			 */
			userId: string
		}
		ScheduleResponseDTO: {
			/**
			 * @description Schedule
			 * @example {
			 *       "id": "IkqiJlXJ7o9h61tCHHod",
			 *       "name": "Business Hours Schedule",
			 *       "locationId": "ocQHyuzHvysMo5N5VsXc"
			 *     }
			 */
			schedule: components['schemas']['ScheduleObjectResponseDTO']
		}
		ScheduleRuleDTO: {
			/**
			 * @description The date, YYYY-MM-DD (date rules only). At most one rule per date.
			 * @example 2023-04-15
			 */
			date?: string
			/**
			 * @description Day of the week (wday rules only). At most one rule per day.
			 * @example monday
			 * @enum {string}
			 */
			day?:
				| 'sunday'
				| 'monday'
				| 'tuesday'
				| 'wednesday'
				| 'thursday'
				| 'friday'
				| 'saturday'
			/**
			 * @description Time ranges for that day, e.g. 09:00-12:00 and 13:00-17:00. Empty on a date rule: unavailable that date (a holiday or day off).
			 * @example [
			 *       {
			 *         "from": "09:00",
			 *         "to": "17:00"
			 *       }
			 *     ]
			 */
			intervals?: components['schemas']['ScheduleIntervalDTO'][]
			/**
			 * @description wday: weekly hours for one day of the week (set day). date: hours for one date (set date); they replace that weekday's hours on that date.
			 * @example wday
			 * @enum {string}
			 */
			type: 'wday' | 'date'
		}
		SchedulesDTO: {
			/**
			 * @description How long before (reminder) or after (followup) the appointment; at least 1
			 * @example 1
			 */
			timeOffset?: number
			/**
			 * @description Unit of timeOffset
			 * @example hours
			 * @enum {string}
			 */
			unit?: 'minutes' | 'hours' | 'days'
		}
		ServiceAddOnDTO: {
			/**
			 * @description Add-on duration (in minutes)
			 * @example 30
			 */
			duration?: number
			/**
			 * @description Add-on ID
			 * @example 6985f6dfacf123513228d384
			 */
			id: string
			/**
			 * @description Add-on quantity
			 * @example 2
			 */
			quantity?: number
		}
		ServiceAddOnResponseDTO: {
			/**
			 * @description Add-on ID
			 * @example 6985f6dfacf123513228d384
			 */
			id: string
			/**
			 * @description Add-on quantity
			 * @example 2
			 */
			quantity?: number
		}
		ServiceBookingQueryDTO: {
			/**
			 * @description If true the time slot validation would be avoided for any booking creation/update (even the skipSchedulingNotice)
			 * @default false
			 * @example false
			 */
			overrideAvailability: boolean
			/**
			 * @description If set to true, the minimum scheduling notice and date range would be ignored
			 * @default false
			 * @example false
			 */
			skipSchedulingNotice: boolean
		}
		ServiceBookingResponseDTO: {
			/**
			 * @description Booking ID
			 * @example 7NkT25Vor1v4aQatFsv2
			 */
			bookingId: string
			/**
			 * @description Contact ID
			 * @example 9NkT25Vor1v4aQatFsv2
			 */
			contactId: string
			/**
			 * @description Booking booked by metadata
			 * @example {
			 *       "userId": "7NkT25Vor1v4aQatFsv2",
			 *       "source": "public_api"
			 *     }
			 */
			createdBy: components['schemas']['CreatedOrUpdatedBy']
			/**
			 * @description Date Added
			 * @example 2023-09-25T16:00:00+05:30
			 */
			dateAdded: string
			/**
			 * @description Date Updated
			 * @example 2023-09-25T16:00:00+05:30
			 */
			dateUpdated: string
			/**
			 * @description Tells if the booking is deleted
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description End Time
			 * @example 2023-09-25T16:30:00+05:30
			 */
			endTime: string
			/**
			 * @description Location ID
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			locationId: string
			/**
			 * @description Meeting Location (If service location is an ask the booker, then the meeting location is used for the booking)
			 * @example 123 Main St, Anytown, USA
			 */
			meetingLocation?: string
			/**
			 * @description Service Location ID
			 * @example 65e5f6dfacf123513228d384
			 */
			serviceLocationId: string
			/**
			 * @description Services
			 * @example [
			 *       {
			 *         "id": "68e5f6dfacf123513228d384",
			 *         "serviceCategoryId": "3c4d5e6f7890123456789abc",
			 *         "serviceStaffId": "7NkT25Vor1v4aQatFsv2",
			 *         "serviceStartTime": "2023-09-25T16:00:00+05:30",
			 *         "serviceEndTime": "2023-09-25T16:30:00+05:30"
			 *       }
			 *     ]
			 */
			services: components['schemas']['ServiceDTO'][]
			/**
			 * @description Start Time
			 * @example 2023-09-25T16:00:00+05:30
			 */
			startTime: string
			/**
			 * @description Status
			 * @example confirmed
			 */
			status: string
			/**
			 * @description Timezone
			 * @example America/New_York
			 */
			timezone: string
			/**
			 * @description Service Booking Title
			 * @example John Doe - Hair Styling
			 */
			title: string
		}
		ServiceBookingsListResponseDTO: {
			/**
			 * @description Service Bookings
			 * @example [
			 *       {
			 *         "bookingId": "7NkT25Vor1v4aQatFsv2",
			 *         "locationId": "0007BWpSzSwfiuSl0tR2",
			 *         "contactId": "9NkT25Vor1v4aQatFsv2",
			 *         "serviceLocationId": "65e5f6dfacf123513228d384",
			 *         "title": "John Doe - Hair Styling",
			 *         "startTime": "2023-09-25T16:00:00+05:30",
			 *         "endTime": "2023-09-25T16:30:00+05:30",
			 *         "timezone": "America/New_York",
			 *         "status": "confirmed",
			 *         "deleted": false
			 *       }
			 *     ]
			 */
			bookings: components['schemas']['ServiceBookingResponseDTO'][]
		}
		ServiceDTO: {
			/**
			 * @description Service ID
			 * @example 68e5f6dfacf123513228d384
			 */
			id: string
			/**
			 * @description Service Add-ons
			 * @example [
			 *       {
			 *         "id": "6985f6dfacf123513228d384"
			 *       }
			 *     ]
			 */
			serviceAddOns?: components['schemas']['ServiceAddOnResponseDTO'][]
			/**
			 * @description Service Category ID
			 * @example 3c4d5e6f7890123456789abc
			 */
			serviceCategoryId: string
			/**
			 * @description Service End Time
			 * @example 2023-09-25T16:30:00+05:30
			 */
			serviceEndTime: string
			/**
			 * @description Service Resources
			 * @example [
			 *       {
			 *         "id": "6985f6dfacf123513228d384"
			 *       }
			 *     ]
			 */
			serviceResources?: components['schemas']['ServiceResourceDTO'][]
			/**
			 * @description Service Staff ID
			 * @example 7NkT25Vor1v4aQatFsv2
			 */
			serviceStaffId: string
			/**
			 * @description Service Start Time
			 * @example 2023-09-25T16:00:00+05:30
			 */
			serviceStartTime: string
		}
		ServiceLocationListResponseDTO: {
			/**
			 * @description List of service locations
			 * @example [
			 *       {
			 *         "id": "65e5f6dfacf123513228d384",
			 *         "locationId": "0007BWpSzSwfiuSl0tR2",
			 *         "name": "Main Office"
			 *       }
			 *     ]
			 */
			serviceLocations: components['schemas']['ServiceLocationResponseDTO'][]
		}
		ServiceLocationResponseDTO: {
			/**
			 * @description Use a full street address when locationType is offline. Use a user-facing label when locationType is ask_booker.
			 * @example 456 Market Street, Suite 200, San Francisco, CA 94105
			 */
			address?: string
			/**
			 * @description URL of the cover image displayed for this location
			 * @example https://storage.example.com/locations/downtown-wellness-center/cover.jpg
			 */
			coverImage?: string
			/**
			 * @description Service Location ID
			 * @example 65e5f6dfacf123513228d384
			 */
			id: string
			/**
			 * @description Whether location is active
			 * @default true
			 * @example true
			 */
			isActive: boolean
			/**
			 * @description Whether location is private (not shown publicly)
			 * @default false
			 * @example false
			 */
			isPrivate: boolean
			/**
			 * @description Location ID
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			locationId: string
			/**
			 * @description Location type
			 * @example offline
			 * @enum {string}
			 */
			locationType?: 'offline' | 'ask_booker'
			/**
			 * @description Location name
			 * @example Downtown Wellness Center
			 */
			name: string
			/**
			 * @description Contact phone number for the service location
			 * @example +1-415-555-0198
			 */
			phone?: string
			/**
			 * @description Unique URL-friendly identifier for the service location
			 * @example downtown-wellness-center
			 */
			slug: string
		}
		ServiceResourceDTO: {
			/**
			 * @description Resource ID
			 * @example 6985f6dfacf123513228d384
			 */
			id: string
		}
		ServiceResponseDTO: {
			/**
			 * @description Service cover image URL
			 * @example https://example.com/cover.jpg
			 */
			coverImage?: string
			/**
			 * @description Service description
			 * @example Full hair styling session
			 */
			description?: string
			/**
			 * @description Service event color (hex)
			 * @example #66C61C
			 */
			eventColor?: string
			/**
			 * @description Custom form ID (will be used to display the custom form on the booking page, if only one service is selected)
			 * @example 65e5f6dfacf123513228d390
			 */
			formId?: string
			/**
			 * @description Service ID
			 * @example 65e5f6dfacf123513228d384
			 */
			id: string
			/**
			 * @description Whether service is private (not shown publicly)
			 * @default false
			 * @example false
			 */
			isPrivate: boolean
			/**
			 * @description Location ID
			 * @example 0007BWpSzSwfiuSl0tR2
			 */
			locationId: string
			/**
			 * @description Service name
			 * @example Hair Styling
			 */
			name: string
			/**
			 * @description Payment details
			 * @example {
			 *       "amount": 50,
			 *       "deposit": 20,
			 *       "depositType": "amount"
			 *     }
			 */
			payment?: components['schemas']['PaymentDTO']
			/**
			 * @description Post-buffer: Additional time that can be added after an appointment, allowing for extra time to wrap up
			 * @example 15
			 */
			postBuffer?: number
			/**
			 * @description Post-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			postBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Pre-Buffer is additional time that can be added before an appointment, allowing for extra time to get ready
			 * @example 10
			 */
			preBuffer?: number
			/**
			 * @description Pre-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			preBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Service category ID
			 * @example 65e5f6dfacf123513228d381
			 */
			serviceCategoryId?: string
			/**
			 * @description This controls the duration of the appointment
			 * @example 60
			 */
			serviceDuration?: number
			/**
			 * @description Duration unit
			 * @example mins
			 * @enum {string}
			 */
			serviceDurationUnit?: 'mins' | 'hours'
			/**
			 * @description Unique URL-friendly identifier
			 * @example hair-styling
			 */
			slug?: string
			/**
			 * @description Assigned staff members
			 * @example [
			 *       {
			 *         "id": "65e5f6dfacf123513228d384"
			 *       }
			 *     ]
			 */
			staff?: components['schemas']['StaffDTO'][]
			/**
			 * @description Service variations
			 * @example [
			 *       {
			 *         "id": "65e5f6dfacf123513228d384",
			 *         "name": "Standard Haircut",
			 *         "serviceDuration": 30,
			 *         "payment": {
			 *           "amount": 50
			 *         }
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['ServiceVariationDTO'][]
		}
		ServiceResponseWrapperDTO: {
			/**
			 * @description Service details
			 * @example {
			 *       "id": "65e5f6dfacf123513228d384",
			 *       "locationId": "0007BWpSzSwfiuSl0tR2",
			 *       "name": "Hair Styling"
			 *     }
			 */
			service: components['schemas']['ServiceResponseDTO']
		}
		ServicesListResponseDTO: {
			/**
			 * @description List of services
			 * @example [
			 *       {
			 *         "id": "65e5f6dfacf123513228d384",
			 *         "locationId": "0007BWpSzSwfiuSl0tR2",
			 *         "name": "Hair Styling"
			 *       }
			 *     ]
			 */
			services: components['schemas']['ServiceResponseDTO'][]
		}
		ServiceVariationDTO: {
			/**
			 * @description Variation ID
			 * @example 65e5f6dfacf123513228d384
			 */
			id: string
			/**
			 * @description Variation name
			 * @example Standard Haircut
			 */
			name: string
			/**
			 * @description Payment details
			 * @example {
			 *       "amount": 50,
			 *       "deposit": 20,
			 *       "depositType": "amount"
			 *     }
			 */
			payment?: components['schemas']['PaymentDTO']
			/**
			 * @description Post-buffer: Additional time that can be added after an appointment, allowing for extra time to wrap up
			 * @example 15
			 */
			postBuffer?: number
			/**
			 * @description Post-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			postBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Pre-Buffer is additional time that can be added before an appointment, allowing for extra time to get ready
			 * @example 10
			 */
			preBuffer?: number
			/**
			 * @description Pre-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			preBufferUnit?: 'mins' | 'hours'
			/**
			 * @description This controls the duration of the appointment
			 * @example 30
			 */
			serviceDuration?: number
			/**
			 * @description Duration unit
			 * @example mins
			 * @enum {string}
			 */
			serviceDurationUnit?: 'mins' | 'hours'
		}
		SlotsSchema: {
			/**
			 * @description Available time slots in ISO 8601 format
			 * @example [
			 *       "2024-10-28T10:00:00-05:00",
			 *       "2024-10-28T11:00:00-05:00"
			 *     ]
			 */
			slots: string[]
		}
		StaffDTO: {
			/**
			 * @description Staff ID
			 * @example 65e5f6dfacf123513228d384
			 */
			id: string
		}
		TeamMember: {
			/**
			 * @description Marks a user as primary. This property is required in case of collective booking calendars. Only one user can be primary.
			 * @example true
			 */
			isPrimary?: boolean
			/**
			 * @description Meeting location configuration for event calendar.
			 *     - *Multiple locations are allowed only when one team member is selected.*
			 *     - *For **Class booking** and **Collective** calendars, only one location configuration is allowed for each team member.*
			 * @example [
			 *       {
			 *         "kind": "custom",
			 *         "location": "https://meet.google.com/abc-def"
			 *       }
			 *     ]
			 */
			locationConfigurations?: components['schemas']['LocationConfiguration'][]
			/**
			 * @deprecated
			 * @description 🚨 Deprecated! Use `locationConfigurations.location` instead.
			 */
			readonly meetingLocation?: string
			/**
			 * @deprecated
			 * @description 🚨 Deprecated! Use `locationConfigurations.kind` instead.
			 * @default custom
			 * @example custom
			 * @enum {string}
			 */
			readonly meetingLocationType:
				| 'custom'
				| 'zoom'
				| 'gmeet'
				| 'phone'
				| 'address'
				| 'teams'
				| 'booker'
			/**
			 * @description Priority of the team member for round robin
			 * @default 0.5
			 * @example 0.5
			 * @enum {number}
			 */
			priority: 0 | 0.5 | 1
			/**
			 * @description User ID of the team member
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			userId: string
		}
		TeamMemberResponse: {
			/**
			 * @description Marks a user as primary. This property is required in case of collective booking calendars. Only one user can be primary.
			 * @example true
			 */
			isPrimary?: boolean
			/**
			 * @description Meeting location configurations
			 * @example [
			 *       {
			 *         "kind": "custom",
			 *         "location": "https://meet.google.com/abc-def"
			 *       }
			 *     ]
			 */
			locationConfigurations?: components['schemas']['LocationConfigurationResponse'][]
			/**
			 * @deprecated
			 * @description 🚨 Deprecated! Use `locationConfigurations.location` instead.
			 */
			readonly meetingLocation?: string
			/**
			 * @deprecated
			 * @description 🚨 Deprecated! Use `locationConfigurations.kind` instead.
			 * @default custom
			 * @example custom
			 * @enum {string}
			 */
			readonly meetingLocationType:
				| 'custom'
				| 'zoom'
				| 'gmeet'
				| 'phone'
				| 'address'
				| 'teams'
				| 'booker'
			/**
			 * @description Priority of the team member for round robin
			 * @default 0.5
			 * @example 0.5
			 * @enum {number}
			 */
			priority: 0 | 0.5 | 1
			/**
			 * @description User ID of the team member
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			userId: string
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
		UpdateAvailability: {
			/**
			 * @description Formulate the date string in the format of `<YYYY-MM-DD in local timezone>T00:00:00.000Z`.
			 * @example 2023-09-24T00:00:00.000Z
			 */
			date: string
			/**
			 * @description Whether this availability is deleted
			 * @default false
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description Available hours for the date
			 * @example [
			 *       {
			 *         "openHour": 8,
			 *         "openMinute": 0,
			 *         "closeHour": 17,
			 *         "closeMinute": 0
			 *       }
			 *     ]
			 */
			hours: components['schemas']['Hour'][]
			/**
			 * @description The ID of the custom availability object. It is required while updating or deleting the existing custom date availability
			 * @example YWxwZHlrZmR5bnpnbHdu
			 */
			id?: string
		}
		UpdateCalendarNotificationsDTO: {
			/**
			 * @description Additional email addresses to receive notifications.
			 * @example [
			 *       "example1@email.com",
			 *       "example2@email.com"
			 *     ]
			 */
			additionalEmailIds?: string[]
			/**
			 * @description Additional phone numbers to receive notifications.
			 * @example [
			 *       "+919876744444",
			 *       "+919876744445"
			 *     ]
			 */
			additionalPhoneNumbers?: string[]
			/**
			 * @description When to send a followup: up to 3 entries, each a separate send after the appointment ends. Only for notificationType followup.
			 * @example [
			 *       {
			 *         "timeOffset": 1,
			 *         "unit": "hours"
			 *       }
			 *     ]
			 */
			afterTime?: components['schemas']['SchedulesDTO'][]
			/**
			 * @description When to send a reminder: up to 3 entries, each a separate send before the appointment starts. Only for notificationType reminder.
			 * @example [
			 *       {
			 *         "timeOffset": 1,
			 *         "unit": "hours"
			 *       }
			 *     ]
			 */
			beforeTime?: components['schemas']['SchedulesDTO'][]
			/**
			 * @description Message body for email or SMS. Not used for WhatsApp (templateId) or in-app notifications.
			 * @example Your appointment has been confirmed.
			 */
			body?: string
			/**
			 * @description Channel: email, sms, whatsapp or inApp (in-app notification for users)
			 * @example email
			 * @enum {string}
			 */
			channel?: 'email' | 'inApp' | 'sms' | 'whatsapp'
			/**
			 * @description true deletes the notification (soft delete). Leave out to keep it.
			 * @default false
			 * @example false
			 */
			deleted: boolean
			/**
			 * @description From address for email notification
			 * @example notifications@example.com
			 */
			fromAddress?: string
			/**
			 * @description From name for email/sms notification
			 * @example Acme Scheduling
			 */
			fromName?: string
			/**
			 * @description from number for sms notification
			 * @example +15551234567
			 */
			fromNumber?: string
			/**
			 * @description Is the notification active
			 * @default true
			 * @example true
			 */
			isActive: boolean
			/**
			 * @description When it is sent. booked: an appointment becomes unconfirmed (new). confirmation: it becomes confirmed. cancellation: it is cancelled or marked invalid or no-show. reschedule: its time changes. reminder: before the appointment (beforeTime). followup: after it (afterTime). The visit-* types are for Field Services only.
			 * @example confirmation
			 * @enum {string}
			 */
			notificationType?:
				| 'booked'
				| 'confirmation'
				| 'cancellation'
				| 'reminder'
				| 'followup'
				| 'reschedule'
			/**
			 * @description Who receives it. contact: the booked contact. guest: the appointment's guests. assignedUser: the appointment's host. emails: the addresses in additionalEmailIds. phoneNumbers: the numbers in additionalPhoneNumbers (SMS or WhatsApp). business: service and rental notifications only. In-app notifications go to selectedUsers.
			 * @example user
			 * @enum {string}
			 */
			receiverType?:
				| 'contact'
				| 'guest'
				| 'assignedUser'
				| 'emails'
				| 'phoneNumbers'
				| 'business'
			/**
			 * @description Selected users for in-App and business email notifications. Supports user IDs and special keyword "sub_account_admin"
			 * @example [
			 *       "userId1",
			 *       "userId2",
			 *       "sub_account_admin"
			 *     ]
			 */
			selectedUsers?: string[]
			/**
			 * @description Email subject. Used only when body is set too: an email with a subject but no body sends the default subject and body. Not used for SMS, WhatsApp or in-app notifications.
			 * @example Appointment Confirmation
			 */
			subject?: string
			/**
			 * @description Template id: an email template (used instead of subject and body), or the WhatsApp template for whatsapp.
			 * @example MwPcayliwcdoUFzvbTok
			 */
			templateId?: string
		}
		UpdateCalendarResourceDTO: {
			/**
			 * @description Service calendar IDs to be mapped with the resource.
			 *
			 *         One equipment can only be mapped with one service calendar.
			 *
			 *     One room can be mapped with multiple service calendars.
			 * @example [
			 *       "Jsj0xnlDDjw0SuvX1J13"
			 *     ]
			 */
			calendarIds?: string[]
			/**
			 * @description Capacity of the room.
			 * @example 20
			 */
			capacity?: number
			/**
			 * @description Description of the calendar resource
			 * @example Main conference room projector
			 */
			description?: string
			/**
			 * @description Whether the resource is active
			 * @example true
			 */
			isActive?: boolean
			/**
			 * @description Location ID
			 * @example ocQHyuzHvysMo5N5VsXc
			 */
			locationId?: string
			/**
			 * @description Name of the calendar resource
			 * @example Projector
			 */
			name?: string
			/**
			 * @description Quantity of the out of service equipment.
			 * @example 1
			 */
			outOfService?: number
			/**
			 * @description Quantity of the equipment.
			 * @example 5
			 */
			quantity?: number
		}
		UpdateEventCalendarScheduleDTO: {
			/**
			 * @description Replaces the whole list of rules: to change one day, read the schedule and send every rule with that change. One wday rule per working day, plus date rules for dates that differ.
			 * @example [
			 *       {
			 *         "type": "wday",
			 *         "day": "monday",
			 *         "intervals": [
			 *           {
			 *             "from": "08:00",
			 *             "to": "18:00"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			rules?: components['schemas']['ScheduleRuleDTO'][]
			/**
			 * @description Updated timezone for the schedule (IANA timezone identifier)
			 * @example America/Los_Angeles
			 */
			timezone?: string
		}
		UpdateScheduleDTO: {
			/**
			 * @description Human-readable name for the schedule
			 * @example Updated Business Hours
			 */
			name?: string
			/**
			 * @description Replaces the whole list of rules: to change one day, read the schedule and send every rule with that change. One wday rule per working day, plus date rules for dates that differ.
			 * @example [
			 *       {
			 *         "type": "wday",
			 *         "day": "monday",
			 *         "intervals": [
			 *           {
			 *             "from": "08:00",
			 *             "to": "18:00"
			 *           }
			 *         ]
			 *       }
			 *     ]
			 */
			rules?: components['schemas']['ScheduleRuleDTO'][]
			/**
			 * @description Updated timezone for the schedule (IANA timezone identifier)
			 * @example America/Los_Angeles
			 */
			timezone?: string
		}
		UpdateServiceBookingDTO: {
			/**
			 * @description End Time
			 * @example 2023-09-25T16:30:00+05:30
			 */
			endTime?: string
			/**
			 * @description Meeting Location (If service location is an ask the booker, then the meeting location is required)
			 * @example 123 Main St, Anytown, USA
			 */
			meetingLocation?: string
			/**
			 * @description Service Location ID
			 * @example 65e5f6dfacf123513228d384
			 */
			serviceLocationId?: string
			/**
			 * @description If provided, services sent in the request will replace the existing services in the booking.
			 * @example [
			 *       {
			 *         "id": "a3b4c5d6e7f8901234567890",
			 *         "staffId": "8MkU36Wps2w5bRbuGtw3"
			 *       }
			 *     ]
			 */
			services?: components['schemas']['CreateBookingServiceDTO'][]
			/**
			 * @description Start Time
			 * @example 2021-06-23T03:30:00+05:30
			 */
			startTime?: string
			/**
			 * @description Status
			 * @example confirmed
			 * @enum {string}
			 */
			status?:
				| 'confirmed'
				| 'cancelled'
				| 'invalid'
				| 'new'
				| 'showed'
				| 'noshow'
			/**
			 * @description Timezone
			 * @example America/New_York
			 */
			timezone?: string
			/**
			 * @description Title
			 * @example Service Appointment
			 */
			title?: string
		}
		UpdateServiceDTO: {
			/**
			 * @description Service cover image URL
			 * @example https://example.com/cover.jpg
			 */
			coverImage?: string
			/**
			 * @description Service description
			 * @example Full hair styling session
			 */
			description?: string
			/**
			 * @description Service event color (hex)
			 * @example #66C61C
			 */
			eventColor?: string
			/**
			 * @description Custom form ID (will be used to display the custom form on the booking page, if only one service is selected)
			 * @example 65e5f6dfacf123513228d390
			 */
			formId?: string
			/**
			 * @description Whether service is private (not shown publicly)
			 * @example false
			 */
			isPrivate?: boolean
			/**
			 * @description Service name
			 * @example Hair Styling
			 */
			name?: string
			/**
			 * @description Payment details (currency configured in Service Global Settings is used.)
			 * @example {
			 *       "amount": 50,
			 *       "deposit": 20,
			 *       "depositType": "amount"
			 *     }
			 */
			payment?: components['schemas']['PaymentDTO']
			/**
			 * @description Post-buffer: Additional time that can be added after an appointment, allowing for extra time to wrap up
			 * @example 15
			 */
			postBuffer?: number
			/**
			 * @description Post-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			postBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Pre-Buffer is additional time that can be added before an appointment, allowing for extra time to get ready
			 * @example 10
			 */
			preBuffer?: number
			/**
			 * @description Pre-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			preBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Service category ID
			 * @example 65e5f6dfacf123513228d381
			 */
			serviceCategoryId?: string
			/**
			 * @description This controls the duration of the appointment
			 * @example 60
			 */
			serviceDuration?: number
			/**
			 * @description Duration unit
			 * @example mins
			 * @enum {string}
			 */
			serviceDurationUnit?: 'mins' | 'hours'
			/**
			 * @description Unique URL-friendly identifier
			 * @example hair-styling
			 */
			slug?: string
			/**
			 * @description Assigned staff members
			 * @example [
			 *       {
			 *         "id": "65e5f6dfacf123513228d384"
			 *       }
			 *     ]
			 */
			staff?: components['schemas']['StaffDTO'][]
			/**
			 * @description Service variations (an empty array removes all variations). Include an id to update an existing variation; omit the id to create a new one.
			 * @example [
			 *       {
			 *         "id": "65e5f6dfacf123513228d385",
			 *         "name": "Standard Haircut",
			 *         "serviceDuration": 30
			 *       }
			 *     ]
			 */
			variations?: components['schemas']['UpdateServiceVariationDTO'][]
		}
		UpdateServiceLocationDTO: {
			/**
			 * @description Use a full street address when locationType is offline. Use a user-facing label when locationType is ask_booker.
			 * @example 789 5th Avenue, Floor 5, New York, NY 10022
			 */
			address?: string
			/**
			 * @description Updated URL of the cover image
			 * @example https://storage.example.com/locations/midtown-wellness-studio/cover-v2.jpg
			 */
			coverImage?: string
			/**
			 * @description Location type
			 * @example offline
			 * @enum {string}
			 */
			locationType?: 'offline' | 'ask_booker'
			/**
			 * @description Location name
			 * @example California Location
			 */
			name?: string
			/**
			 * @description Updated contact phone number
			 * @example +1-212-555-0199
			 */
			phone?: string
			/**
			 * @description Updated URL-friendly slug identifier
			 * @example midtown-wellness-therapy-studio
			 */
			slug?: string
		}
		UpdateServiceVariationDTO: {
			/**
			 * @description Variation ID
			 * @example 65e5f6dfacf123513228d385
			 */
			id?: string
			/**
			 * @description Variation name
			 * @example Standard Haircut
			 */
			name?: string
			/**
			 * @description Payment details
			 * @example {
			 *       "amount": 50,
			 *       "deposit": 20,
			 *       "depositType": "amount"
			 *     }
			 */
			payment?: components['schemas']['PaymentDTO']
			/**
			 * @description Post-buffer: Additional time that can be added after an appointment, allowing for extra time to wrap up
			 * @example 15
			 */
			postBuffer?: number
			/**
			 * @description Post-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			postBufferUnit?: 'mins' | 'hours'
			/**
			 * @description Pre-Buffer is additional time that can be added before an appointment, allowing for extra time to get ready
			 * @example 10
			 */
			preBuffer?: number
			/**
			 * @description Pre-buffer unit
			 * @example mins
			 * @enum {string}
			 */
			preBufferUnit?: 'mins' | 'hours'
			/**
			 * @description This controls the duration of the appointment
			 * @example 30
			 */
			serviceDuration?: number
			/**
			 * @description Duration unit
			 * @example mins
			 * @enum {string}
			 */
			serviceDurationUnit?: 'mins' | 'hours'
		}
		ValidateGroupSlugPostBody: {
			/**
			 * @description Location Id
			 * @example ve9EPM428h8vShlRW1KT
			 */
			locationId: string
			/**
			 * @description The group slug to check: lowercase letters, numbers and hyphens. Slugs are unique across all sub-accounts.
			 * @example calendar-1
			 */
			slug: string
		}
		ValidateGroupSlugSuccessResponseDTO: {
			/**
			 * @description Whether the slug is free to use for a group
			 * @example true
			 */
			available: boolean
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
	'get-calendars': {
		parameters: {
			query: {
				/** @description Group Id */
				groupId?: string
				/** @description Location Id */
				locationId: string
				/** @description Show drafted */
				showDrafted?: boolean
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
					'application/json': components['schemas']['CalendarsGetSuccessfulResponseDTO']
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
	'create-calendar': {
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
				'application/json': components['schemas']['CalendarCreateDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CalendarByIdSuccessfulResponseDTO']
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
	'get-calendar': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar Id */
				calendarId: string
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
					'application/json': components['schemas']['CalendarByIdSuccessfulResponseDTO']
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
	'update-calendar': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar Id */
				calendarId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CalendarUpdateDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CalendarByIdSuccessfulResponseDTO']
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
	'delete-calendar': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar Id */
				calendarId: string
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
					'application/json': components['schemas']['CalendarDeleteSuccessfulResponseDTO']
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
	'get-slots': {
		parameters: {
			query: {
				/** @description End Date (**⚠️ Important:** Date range cannot be more than 31 days). Exclusive: the range ends just before this time. To include a whole day, end at the start of the next day (for Nov 9 only: startDate = Nov 9 00:00, endDate = Nov 10 00:00, both in epoch milliseconds). */
				endDate: number
				/** @description Start Date (**⚠️ Important:** Date range cannot be more than 31 days) */
				startDate: number
				/** @description The timezone in which the free slots are returned */
				timezone?: string
				/** @description The user for whom the free slots are returned */
				userId?: string
				/** @description The users for whom the free slots are returned */
				userIds?: string[]
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar Id */
				calendarId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Availability map keyed by date (YYYY-MM-DD). Dates with no free slots are left out. */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': {
						[key: string]: components['schemas']['SlotsSchema']
					}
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
	'get-event-notification': {
		parameters: {
			query?: {
				/** @description Include deleted notifications */
				deleted?: boolean
				/** @description Filter by active status */
				isActive?: boolean
				/** @description Number of records to return */
				limit?: number
				/** @description Number of records to skip */
				skip?: number
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar ID */
				calendarId: string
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
					'application/json': components['schemas']['CalendarNotificationResponseDTO'][]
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
	'create-event-notification': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar ID */
				calendarId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateCalendarNotificationDTO'][]
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CalendarNotificationResponseDTO'][]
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
	'find-event-notification': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar ID */
				calendarId: string
				/** @description Notification ID */
				notificationId: string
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
					'application/json': components['schemas']['CalendarNotificationResponseDTO']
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
	'update-event-notification': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar ID */
				calendarId: string
				/** @description Notification ID */
				notificationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateCalendarNotificationsDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CalendarNotificationDeleteResponseDTO']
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
	'delete-event-notification': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar ID */
				calendarId: string
				/** @description Notification ID */
				notificationId: string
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
					'application/json': components['schemas']['CalendarNotificationDeleteResponseDTO']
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
	'get-appointment-notes': {
		parameters: {
			query: {
				/** @description How many notes to return (at most 20). Required: the request fails without it. */
				limit: number
				/** @description Offset of notes to fetch */
				offset: number
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Appointment ID */
				appointmentId: string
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
					'application/json': components['schemas']['GetNotesListSuccessfulResponseDto']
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
	'create-appointment-note': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Appointment ID */
				appointmentId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['NotesDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetCreateUpdateNoteSuccessfulResponseDto']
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
	'update-appointment-note': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Appointment ID */
				appointmentId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['NotesDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetCreateUpdateNoteSuccessfulResponseDto']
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
	'delete-appointment-note': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Appointment ID */
				appointmentId: string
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
					'application/json': components['schemas']['DeleteNoteSuccessfulResponseDto']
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
	'get-blocked-slots': {
		parameters: {
			query: {
				/** @description Either of calendarId, userId or groupId is required */
				calendarId?: string
				/** @description End of the range, epoch milliseconds */
				endTime: string
				/** @description Either of groupId, calendarId or userId is required */
				groupId?: string
				/** @description Location Id */
				locationId: string
				/** @description Start of the range, epoch milliseconds */
				startTime: string
				/** @description User Id - Owner of an appointment. Either of userId, groupId or calendarId is required */
				userId?: string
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
					'application/json': components['schemas']['GetCalendarEventsSuccessfulResponseDTO']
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
	'get-calendar-events': {
		parameters: {
			query: {
				/** @description Either of calendarId, userId or groupId is required */
				calendarId?: string
				/** @description End of the range, epoch milliseconds */
				endTime: string
				/** @description Either of groupId, calendarId or userId is required */
				groupId?: string
				/** @description Location Id */
				locationId: string
				/** @description Start of the range, epoch milliseconds */
				startTime: string
				/** @description User Id - Owner of an appointment. Either of userId, groupId or calendarId is required */
				userId?: string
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
					'application/json': components['schemas']['GetCalendarEventsSuccessfulResponseDTO']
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
	'delete-event': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Event Id or Instance id. For recurring appointments send masterEventId to modify original series. */
				eventId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['DeleteAppointmentSchema']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteEventSuccessfulResponseDto']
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
			/** @description The event id is invalid or the event was already deleted. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'create-appointment': {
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
				'application/json': components['schemas']['AppointmentCreateSchema']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['AppointmentSchemaResponse']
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
	'get-appointment': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Event Id or Instance id. For recurring appointments send masterEventId to modify original series. */
				eventId: string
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
					'application/json': components['schemas']['GetCalendarEventSuccessfulResponseDTO']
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
	'edit-appointment': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Event Id or Instance id. For recurring appointments send masterEventId to modify original series. */
				eventId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['AppointmentEditSchema']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['AppointmentSchemaResponse']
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
	'create-block-slot': {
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
				'application/json': components['schemas']['BlockSlotCreateRequestDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BlockedSlotSuccessfulResponseDto']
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
	'edit-block-slot': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Event Id or Instance id. For recurring appointments send masterEventId to modify original series. */
				eventId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['BlockSlotEditRequestDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BlockedSlotSuccessfulResponseDto']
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
	'get-groups': {
		parameters: {
			query: {
				/** @description Location Id */
				locationId: string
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
					'application/json': components['schemas']['AllGroupsSuccessfulResponseDTO']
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
	'create-calendar-group': {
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
				'application/json': components['schemas']['GroupCreateDTO']
			}
		}
		responses: {
			/** @description Successful response */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GroupCreateSuccessfulResponseDTO']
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
	'edit-group': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Group Id */
				groupId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['GroupUpdateDTO']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GroupCreateSuccessfulResponseDTO']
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
	'delete-group': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Group Id */
				groupId: string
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
					'application/json': components['schemas']['GroupSuccessfulResponseDTO']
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
			/** @description Group not found, or the group was already deleted. */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'disable-group': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Group Id */
				groupId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['GroupStatusUpdateParams']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GroupSuccessfulResponseDTO']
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
	'validate-groups-slug': {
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
				'application/json': components['schemas']['ValidateGroupSlugPostBody']
			}
		}
		responses: {
			/** @description Successful response */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ValidateGroupSlugSuccessResponseDTO']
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
	'fetch-calendar-resources': {
		parameters: {
			query: {
				/** @description Maximum number of results */
				limit: number
				/** @description Location ID */
				locationId: string
				/** @description Number of results to skip */
				skip: number
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar Resource Type */
				resourceType: 'equipments' | 'rooms'
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Calendar resources listed */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CalendarResourceByIdResponseDTO'][]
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
	'create-calendar-resource': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar Resource Type */
				resourceType: 'equipments' | 'rooms'
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateCalendarResourceDTO']
			}
		}
		responses: {
			/** @description Calendar resource created */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CalendarResourceByIdResponseDTO']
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
	'get-calendar-resource': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar Resource ID */
				id: string
				/** @description Calendar Resource Type */
				resourceType: 'equipments' | 'rooms'
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Calendar resource fetched */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CalendarResourceByIdResponseDTO']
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
	'update-calendar-resource': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar Resource ID */
				id: string
				/** @description Calendar Resource Type */
				resourceType: 'equipments' | 'rooms'
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateCalendarResourceDTO']
			}
		}
		responses: {
			/** @description Calendar resource updated */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CalendarResourceResponseDTO']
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
	'delete-calendar-resource': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Calendar Resource ID */
				id: string
				/** @description Calendar Resource Type */
				resourceType: 'equipments' | 'rooms'
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Calendar resource deleted */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ResourceDeleteResponseDTO']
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
	createSchedule: {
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
				'application/json': components['schemas']['CreateScheduleDTO']
			}
		}
		responses: {
			/** @description Schedule created successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ScheduleResponseDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Validation errors in schedule rules or conflicting data */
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
	getScheduleById: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the schedule */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Schedule found and retrieved successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ScheduleResponseDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Schedule with the specified ID was not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	updateSchedule: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the schedule to update */
				id: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateScheduleDTO']
			}
		}
		responses: {
			/** @description Schedule updated successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ScheduleResponseDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Schedule with the specified ID was not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Validation errors in schedule rules or conflicting data */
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
	deleteSchedule: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the schedule to delete */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Schedule deleted successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': {
						/**
						 * @description Whether the deletion was successful
						 * @example true
						 */
						success?: boolean
					}
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Schedule with the specified ID was not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	'add-calendar-to-schedule': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the team calendar to add to the schedule */
				calendarId: string
				/** @description Unique identifier of the schedule */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Calendar successfully added to schedule */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': {
						/**
						 * @description Whether the operation was successful
						 * @example true
						 */
						success?: boolean
					}
				}
			}
			/** @description Schedule and calendar must belong to the same location */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Schedule or calendar not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
		}
	}
	'remove-calendar-from-schedule': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the calendar to remove from the schedule */
				calendarId: string
				/** @description Unique identifier of the schedule */
				id: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Calendar successfully removed from schedule */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': {
						/**
						 * @description Whether the operation was successful
						 * @example true
						 */
						success?: boolean
					}
				}
			}
			/** @description Schedule and calendar must belong to the same location */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Schedule or calendar not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
		}
	}
	getCalendarSchedule: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the event calendar */
				calendarId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Schedule retrieved successfully for the event calendar */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['EventCalendarScheduleWrapperDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Event calendar or schedule with the specified ID was not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
		}
	}
	updateCalendarSchedule: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the event calendar */
				calendarId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateEventCalendarScheduleDTO']
			}
		}
		responses: {
			/** @description Schedule updated successfully for the event calendar */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['EventCalendarScheduleWrapperDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Event calendar or schedule with the specified ID was not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Validation errors in schedule rules or conflicting data */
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
	createCalendarSchedule: {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique identifier of the event calendar */
				calendarId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreateEventCalendarScheduleDTO']
			}
		}
		responses: {
			/** @description Schedule created successfully for the event calendar */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['EventCalendarScheduleWrapperDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
			401: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['UnauthorizedDTO']
				}
			}
			/** @description Event calendar with the specified ID was not found */
			404: {
				headers: {
					[name: string]: unknown
				}
				content?: never
			}
			/** @description Validation errors in schedule rules or conflicting data */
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
	getAllSchedules: {
		parameters: {
			query: {
				/** @description Calendar ID for filtering schedules by specific calendar */
				calendarId?: string
				/** @description Maximum number of items to return (max 500) */
				limit?: number
				/** @description Location ID to filter schedules by */
				locationId: string
				/** @description Number of items to skip for pagination */
				skip?: number
				/** @description User ID to filter schedules by specific user. Optional. */
				userId?: string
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
			/** @description Schedules retrieved successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['GetAllSchedulesResponseDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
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
	'get-service-bookings': {
		parameters: {
			query: {
				/** @description End Time (timestamp in milliseconds as string) */
				endTime: string
				/** @description Location ID */
				locationId: string
				/** @description Service Location ID */
				serviceLocationId?: string
				/** @description Start Time (timestamp in milliseconds as string) */
				startTime: string
				/** @description Timezone */
				timezone?: string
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
					'application/json': components['schemas']['ServiceBookingsListResponseDTO']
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
			/** @description User not authenticated */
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
	'create-service-booking': {
		parameters: {
			query?: {
				/** @description If true the time slot validation would be avoided for any booking creation/update (even the skipSchedulingNotice) */
				overrideAvailability?: boolean
				/** @description If set to true, the minimum scheduling notice and date range would be ignored */
				skipSchedulingNotice?: boolean
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path?: never
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['CreatePublicServiceBookingDTO']
			}
		}
		responses: {
			/** @description Booking created successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateOrUpdateServiceBookingResponseDTO']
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
			/** @description User not authenticated */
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
	'get-service-booking-by-id': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique Service Booking ID */
				bookingId: string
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
					'application/json': components['schemas']['ServiceBookingResponseDTO']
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
			/** @description User not authenticated */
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
	'update-service-booking': {
		parameters: {
			query?: {
				/** @description If true the time slot validation would be avoided for any booking creation/update (even the skipSchedulingNotice) */
				overrideAvailability?: boolean
				/** @description If set to true, the minimum scheduling notice and date range would be ignored */
				skipSchedulingNotice?: boolean
			}
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique Service Booking ID */
				bookingId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateServiceBookingDTO']
			}
		}
		responses: {
			/** @description Booking updated successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['CreateOrUpdateServiceBookingResponseDTO']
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
			/** @description User not authenticated */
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
	'delete-service-booking': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique Service Booking ID */
				bookingId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Booking deleted successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteServiceBookingResponseDTO']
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
			/** @description User not authenticated */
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
	'get-services-catalog': {
		parameters: {
			query: {
				/** @description Filter services: true = private only, false = public only, unset = all services */
				isPrivate?: boolean
				/** @description Location ID */
				locationId: string
				/** @description Filter by service category ID */
				serviceCategoryId?: string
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
					'application/json': components['schemas']['ServicesListResponseDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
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
	'create-service-catalog': {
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
				'application/json': components['schemas']['CreateServiceDTO']
			}
		}
		responses: {
			/** @description Service created successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ServiceResponseWrapperDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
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
	'get-service-catalog-by-id': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Service ID */
				serviceId: string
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
					'application/json': components['schemas']['ServiceResponseWrapperDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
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
	'update-service-catalog': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Service ID */
				serviceId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateServiceDTO']
			}
		}
		responses: {
			/** @description Service updated successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ServiceResponseWrapperDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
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
	'delete-service-catalog': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Service ID */
				serviceId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Service deleted successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteServiceResponseDTO']
				}
			}
			/** @description Invalid request parameters */
			400: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['BadRequestDTO']
				}
			}
			/** @description User not authenticated */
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
	'get-service-locations': {
		parameters: {
			query: {
				/** @description Location ID */
				locationId: string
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
					'application/json': components['schemas']['ServiceLocationListResponseDTO']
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
			/** @description User not authenticated */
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
	'create-service-location': {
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
				'application/json': components['schemas']['CreateServiceLocationDTO']
			}
		}
		responses: {
			/** @description Service location created successfully */
			201: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ServiceLocationResponseDTO']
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
			/** @description User not authenticated */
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
	'get-service-location-by-id': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique Service Location ID */
				serviceLocationId: string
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
					'application/json': components['schemas']['ServiceLocationResponseDTO']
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
			/** @description User not authenticated */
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
	'update-service-location': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique Service Location ID */
				serviceLocationId: string
			}
			cookie?: never
		}
		requestBody: {
			content: {
				'application/json': components['schemas']['UpdateServiceLocationDTO']
			}
		}
		responses: {
			/** @description Service location updated successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['ServiceLocationResponseDTO']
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
			/** @description User not authenticated */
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
	'delete-service-location': {
		parameters: {
			query?: never
			header: {
				/** @description API Version */
				Version: '2021-07-28'
			}
			path: {
				/** @description Unique Service Location ID */
				serviceLocationId: string
			}
			cookie?: never
		}
		requestBody?: never
		responses: {
			/** @description Service location deleted successfully */
			200: {
				headers: {
					[name: string]: unknown
				}
				content: {
					'application/json': components['schemas']['DeleteServiceLocationResponseDTO']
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
			/** @description User not authenticated */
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
