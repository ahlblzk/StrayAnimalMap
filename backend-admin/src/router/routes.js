import DashboardView from "../views/DashboardView.vue";
import AnimalsView from "../views/AnimalsView.vue";
import ReportsView from "../views/ReportsView.vue";
import TasksView from "../views/TasksView.vue";
import FeedView from "../views/FeedView.vue";
import UsersView from "../views/UsersView.vue";
import SettingsView from "../views/SettingsView.vue";
import LoginView from "../views/LoginView.vue";

export default [
  { path: "/", component: DashboardView },
  { path: "/animals", component: AnimalsView },
  { path: "/reports", component: ReportsView },
  { path: "/tasks", component: TasksView },
  { path: "/feed", component: FeedView },
  { path: "/users", component: UsersView },
  { path: "/settings", component: SettingsView },
  { path: "/login", component: LoginView },
];

