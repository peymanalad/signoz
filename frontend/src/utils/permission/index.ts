import ROUTES from 'constants/routes';
import { ROLES } from 'types/roles';

export type ComponentTypes =
	| 'current_org_settings'
	| 'invite_members'
	| 'create_new_dashboards'
	| 'import_dashboard'
	| 'export_dashboard'
	| 'add_new_alert'
	| 'add_new_channel'
	| 'set_retention_period'
	| 'action'
	| 'save_layout'
	| 'edit_dashboard'
	| 'delete_widget'
	| 'new_dashboard'
	| 'new_alert_action'
	| 'edit_widget'
	| 'add_panel'
	| 'page_pipelines'
	| 'edit_locked_dashboard'
	| 'add_panel_locked_dashboard';

export const componentPermission: Record<ComponentTypes, ROLES[]> = {
        current_org_settings: ['ADMIN'],
        invite_members: ['ADMIN'],
	create_new_dashboards: ['ADMIN', 'EDITOR'],
	import_dashboard: ['ADMIN', 'EDITOR'],
	export_dashboard: ['ADMIN', 'EDITOR', 'VIEWER'],
	add_new_alert: ['ADMIN', 'EDITOR'],
	add_new_channel: ['ADMIN'],
	set_retention_period: ['ADMIN'],
	action: ['ADMIN', 'EDITOR'],
	save_layout: ['ADMIN', 'EDITOR', 'AUTHOR'],
	edit_dashboard: ['ADMIN', 'EDITOR', 'AUTHOR'],
	delete_widget: ['ADMIN', 'EDITOR', 'AUTHOR'],
	new_dashboard: ['ADMIN', 'EDITOR'],
	new_alert_action: ['ADMIN'],
	edit_widget: ['ADMIN', 'EDITOR'],
	add_panel: ['ADMIN', 'EDITOR', 'AUTHOR'],
	page_pipelines: ['ADMIN', 'EDITOR'],
	edit_locked_dashboard: ['ADMIN', 'AUTHOR'],
	add_panel_locked_dashboard: ['ADMIN', 'AUTHOR'],
};

const ADMIN_ONLY: ROLES[] = ['ADMIN'];
const ADMIN_EDITOR: ROLES[] = ['ADMIN', 'EDITOR'];
const DASHBOARD_VIEWER: ROLES[] = ['ADMIN', 'EDITOR', 'VIEWER'];
export const routePermission: Record<keyof typeof ROUTES, ROLES[]> = {
        HOME: DASHBOARD_VIEWER,
        ALERTS_NEW: ADMIN_EDITOR,
        ORG_SETTINGS: ADMIN_ONLY,
        MY_SETTINGS: ADMIN_EDITOR,
        SERVICE_MAP: ADMIN_EDITOR,
        ALL_CHANNELS: ADMIN_EDITOR,
        INGESTION_SETTINGS: ADMIN_EDITOR,
        ALL_DASHBOARD: DASHBOARD_VIEWER,
        MESSAGING_QUEUES_KAFKA: ADMIN_EDITOR,
        MESSAGING_QUEUES_KAFKA_DETAIL: ADMIN_EDITOR,
        ALL_ERROR: ADMIN_EDITOR,
        APPLICATION: ADMIN_EDITOR,
        CHANNELS_EDIT: ADMIN_ONLY,
        CHANNELS_NEW: ADMIN_ONLY,
        DASHBOARD: DASHBOARD_VIEWER,
        DASHBOARD_WIDGET: DASHBOARD_VIEWER,
        EDIT_ALERTS: ADMIN_EDITOR,
        ERROR_DETAIL: ADMIN_EDITOR,
        HOME_PAGE: DASHBOARD_VIEWER,
        LIST_ALL_ALERT: ADMIN_EDITOR,
        ALERT_HISTORY: ADMIN_EDITOR,
        ALERT_OVERVIEW: ADMIN_EDITOR,
        LOGIN: ADMIN_EDITOR,
        NOT_FOUND: ADMIN_EDITOR,
        PASSWORD_RESET: ADMIN_EDITOR,
        SERVICE_METRICS: ADMIN_EDITOR,
        SETTINGS: ADMIN_EDITOR,
        SIGN_UP: ADMIN_EDITOR,
        TRACES_EXPLORER: ADMIN_EDITOR,
        TRACE: ADMIN_EDITOR,
        TRACE_DETAIL: ADMIN_EDITOR,
        UN_AUTHORIZED: ADMIN_EDITOR,
        USAGE_EXPLORER: ADMIN_EDITOR,
        VERSION: ADMIN_EDITOR,
        LOGS: ADMIN_EDITOR,
        LOGS_EXPLORER: ADMIN_EDITOR,
        LIVE_LOGS: ADMIN_EDITOR,
        LIST_LICENSES: ADMIN_ONLY,
        LOGS_INDEX_FIELDS: ADMIN_EDITOR,
        LOGS_PIPELINES: ADMIN_EDITOR,
        TRACE_EXPLORER: ADMIN_EDITOR,
        GET_STARTED: ADMIN_EDITOR,
        ONBOARDING: ADMIN_ONLY,
        GET_STARTED_WITH_CLOUD: ADMIN_EDITOR,
        GET_STARTED_APPLICATION_MONITORING: ADMIN_EDITOR,
        GET_STARTED_INFRASTRUCTURE_MONITORING: ADMIN_EDITOR,
        GET_STARTED_LOGS_MANAGEMENT: ADMIN_EDITOR,
        GET_STARTED_AWS_MONITORING: ADMIN_EDITOR,
        GET_STARTED_AZURE_MONITORING: ADMIN_EDITOR,
        WORKSPACE_LOCKED: ADMIN_EDITOR,
        WORKSPACE_SUSPENDED: ADMIN_EDITOR,
        BILLING: ADMIN_ONLY,
        SUPPORT: ADMIN_EDITOR,
        SOMETHING_WENT_WRONG: ADMIN_EDITOR,
        LOGS_SAVE_VIEWS: ADMIN_EDITOR,
        TRACES_SAVE_VIEWS: ADMIN_EDITOR,
        TRACES_FUNNELS: ADMIN_EDITOR,
        TRACES_FUNNELS_DETAIL: ADMIN_EDITOR,
        API_KEYS: ADMIN_ONLY,
        CUSTOM_DOMAIN_SETTINGS: ADMIN_ONLY,
        LOGS_BASE: ADMIN_EDITOR,
        OLD_LOGS_EXPLORER: ADMIN_EDITOR,
        SHORTCUTS: ADMIN_EDITOR,
        INTEGRATIONS: ADMIN_EDITOR,
        SERVICE_TOP_LEVEL_OPERATIONS: ADMIN_EDITOR,
        INFRASTRUCTURE_MONITORING_HOSTS: ADMIN_EDITOR,
        INFRASTRUCTURE_MONITORING_KUBERNETES: ADMIN_EDITOR,
        MESSAGING_QUEUES_CELERY_TASK: ADMIN_EDITOR,
        MESSAGING_QUEUES_OVERVIEW: ADMIN_EDITOR,
        METRICS_EXPLORER: ADMIN_EDITOR,
        METRICS_EXPLORER_EXPLORER: ADMIN_EDITOR,
        METRICS_EXPLORER_VIEWS: ADMIN_EDITOR,
        API_MONITORING: ADMIN_EDITOR,
        WORKSPACE_ACCESS_RESTRICTED: ADMIN_EDITOR,
        METRICS_EXPLORER_BASE: ADMIN_EDITOR,
        INFRASTRUCTURE_MONITORING_BASE: ADMIN_EDITOR,
        API_MONITORING_BASE: ADMIN_EDITOR,
        MESSAGING_QUEUES_BASE: ADMIN_EDITOR,
        METER_EXPLORER: ADMIN_EDITOR,
        METER: ADMIN_EDITOR,
        METER_EXPLORER_VIEWS: ADMIN_EDITOR,
};
