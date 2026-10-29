import { r as __toESM, t as __commonJSMin } from "./rolldown-runtime-Bk_YeHJf.js";
import { n as require_client, t as require_jsx_runtime } from "./vendor-react-Ccdc9U8k.js";
import { a as Bar, c as Tooltip, f as require_react, i as XAxis, l as Legend, n as BarChart, o as Pie, r as YAxis, s as Cell, t as PieChart, u as ResponsiveContainer } from "./vendor-charts-C4cz_lp-.js";
import { A as getFirestore, C as persistentMultipleTabManager, D as writeBatch, E as updateDoc, F as getApps, I as initializeApp, M as serverTimestamp, N as setLogLevel, O as collection, P as getApp, S as persistentLocalCache, T as setDoc, _ as getDocs, a as getMessagingInWindow, b as onSnapshot, c as onMessage, d as onAuthStateChanged, f as signInAnonymously, g as getDoc, h as deleteDoc, i as uploadBytesResumable, j as initializeFirestore, k as doc, l as GoogleAuthProvider, m as addDoc, n as getStorage, o as getToken, p as signInWithPopup, r as ref, s as isWindowSupported, t as getDownloadURL, u as getAuth, v as limit, w as query, x as orderBy, y as memoryLocalCache } from "./vendor-firebase-CFxvq8H4.js";
import { $ as Monitor, $t as Bell, A as Share2, At as FileSpreadsheet, B as Radio, Bt as CircleAlert, C as Sparkles, Ct as HandHeart, D as Shield, Dt as File, E as SlidersVertical, Et as Flame, F as Save, Ft as Download, G as Pin, Gt as Check, H as Printer, Ht as ChevronRight, I as RotateCw, It as Copy, J as Pause, Jt as ChartColumn, K as Phone, Kt as CheckCheck, L as RotateCcw, Lt as Clock, M as Send, Mt as Eye, N as Search, Nt as ExternalLink, O as ShieldCheck, Ot as Film, P as Scan, Pt as Droplets, Q as Moon, Qt as BookOpen, R as Reply, Rt as CircleCheck, S as Square, St as HardDrive, T as Smartphone, Tt as FolderPlus, U as Plus, Ut as ChevronLeft, V as QrCode, Vt as ChevronUp, W as Play, Wt as ChevronDown, X as Palette, Xt as Calendar, Y as Paperclip, Yt as Camera, Z as Music, Zt as Bug, _ as TrendingUp, _t as Info, a as WifiOff, at as Medal, b as Tag, bt as Hourglass, c as Volume2, ct as LogOut, d as UserMinus, dt as LoaderCircle, en as BellRing, et as Minimize2, f as UserPlus, ft as List, g as TriangleAlert, gt as Languages, h as Trophy, ht as LayoutGrid, i as Wifi, it as Megaphone, j as Settings, jt as FileCheck2, k as ShieldAlert, kt as FileText, l as Users, lt as LogIn, m as Upload, mt as Leaf, n as ZoomIn, nn as ArrowRight, nt as MessageSquare, o as Vote, ot as Maximize2, p as UserCheck, pt as Link, q as PenLine, qt as ChartPie, r as X, rn as Activity, rt as MessageCircle, s as VolumeX, st as MapPin, t as ZoomOut, tn as ArrowUpDown, tt as Mic, u as User, ut as Lock, v as Trash2, vt as Image$1, w as Smile, wt as Folder, x as Sun, xt as Heart, y as Terminal, yt as House, z as RefreshCw, zt as CircleCheckBig } from "./vendor-icons-CAPRXzBI.js";
//#region \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
//#endregion
//#region src/context/ThemeContext.tsx
var import_client = require_client();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AVAILABLE_THEMES = [
	{
		id: "light",
		name: "Classic Mandir",
		tagline: "Warm cream devotional canvas with crimson festival accents",
		isDark: false,
		swatchBg: "linear-gradient(135deg, #FAF9F6 0%, #FEE2E2 100%)",
		accentHex: "#DC2626",
		themeColorHex: "#DC2626"
	},
	{
		id: "dark",
		name: "Classic Slate",
		tagline: "Deep slate nocturnal contrast with golden diya illumination",
		isDark: true,
		swatchBg: "linear-gradient(135deg, #0B0F19 0%, #1F293D 100%)",
		accentHex: "#F59E0B",
		themeColorHex: "#0B0F19"
	},
	{
		id: "glass",
		name: "Liquid Glass",
		tagline: "Frosted acrylic glassmorphism with luminous sheen & ambient aura",
		isDark: true,
		isGlass: true,
		swatchBg: "linear-gradient(135deg, rgba(30,41,59,0.7) 0%, rgba(245,158,11,0.2) 100%)",
		accentHex: "#38BDF8",
		themeColorHex: "#0F172A"
	},
	{
		id: "saffron",
		name: "Mandir Gold & Kesari",
		tagline: "Traditional sacred saffron and radiant temple gold ambiance",
		isDark: false,
		swatchBg: "linear-gradient(135deg, #FFF7ED 0%, #FEF3C7 50%, #FDE68A 100%)",
		accentHex: "#D97706",
		themeColorHex: "#D97706"
	},
	{
		id: "midnight",
		name: "Midnight Utsav",
		tagline: "Cosmic obsidian night sky lit by warm festive deepam lanterns",
		isDark: true,
		swatchBg: "linear-gradient(135deg, #060911 0%, #111827 50%, #311333 100%)",
		accentHex: "#FBBF24",
		themeColorHex: "#060911"
	},
	{
		id: "emerald",
		name: "Sacred Bilva Grove",
		tagline: "Serene temple garden emerald and auspicious Tulasi green",
		isDark: false,
		swatchBg: "linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 50%, #A7F3D0 100%)",
		accentHex: "#059669",
		themeColorHex: "#064E3B"
	},
	{
		id: "vermilion",
		name: "Royal Sindhoor",
		tagline: "Deep ceremonial red and royal auspicious kumkum celebration",
		isDark: true,
		swatchBg: "linear-gradient(135deg, #4C0519 0%, #881337 50%, #BE123C 100%)",
		accentHex: "#FB7185",
		themeColorHex: "#4C0519"
	}
];
var ThemeContext = (0, import_react.createContext)(void 0);
var THEME_STORAGE_KEY = "gmm_theme_preference_v2";
var ThemeProvider = ({ children }) => {
	const [theme, setThemeState] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem(THEME_STORAGE_KEY);
			if (saved === "light" || saved === "dark" || saved === "glass" || saved === "saffron" || saved === "midnight" || saved === "emerald" || saved === "vermilion" || saved === "system") return saved;
			const oldSaved = localStorage.getItem("gmm_theme_preference");
			if (oldSaved === "dark") return "dark";
			if (oldSaved === "light") return "light";
		} catch {}
		return "light";
	});
	const [systemIsDark, setSystemIsDark] = (0, import_react.useState)(() => {
		if (typeof window !== "undefined" && window.matchMedia) return window.matchMedia("(prefers-color-scheme: dark)").matches;
		return false;
	});
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined" || !window.matchMedia) return;
		const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
		const handler = (e) => setSystemIsDark(e.matches);
		if (mediaQuery.addEventListener) mediaQuery.addEventListener("change", handler);
		else mediaQuery.addListener(handler);
		return () => {
			if (mediaQuery.removeEventListener) mediaQuery.removeEventListener("change", handler);
			else mediaQuery.removeListener(handler);
		};
	}, []);
	const resolvedTheme = theme === "system" ? systemIsDark ? "dark" : "light" : theme;
	const currentThemeDef = AVAILABLE_THEMES.find((t) => t.id === resolvedTheme) || AVAILABLE_THEMES[0];
	const isDark = currentThemeDef.isDark;
	const isGlass = resolvedTheme === "glass";
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		root.classList.remove("theme-light", "theme-dark", "theme-glass", "theme-saffron", "theme-midnight", "theme-emerald", "theme-vermilion");
		root.setAttribute("data-theme", resolvedTheme);
		root.classList.add(`theme-${resolvedTheme}`);
		if (isDark) {
			root.classList.add("dark");
			root.style.colorScheme = "dark";
		} else {
			root.classList.remove("dark");
			root.style.colorScheme = "light";
		}
		if (isGlass) root.classList.add("glass-mode");
		else root.classList.remove("glass-mode");
		const metaThemeColor = document.querySelector("meta[name=\"theme-color\"]");
		if (metaThemeColor) metaThemeColor.setAttribute("content", currentThemeDef.themeColorHex);
	}, [
		resolvedTheme,
		isDark,
		isGlass,
		currentThemeDef
	]);
	const setTheme = (newTheme) => {
		setThemeState(newTheme);
		try {
			localStorage.setItem(THEME_STORAGE_KEY, newTheme);
		} catch {}
	};
	const toggleTheme = () => {
		if (resolvedTheme === "light" || resolvedTheme === "saffron" || resolvedTheme === "emerald") setTheme("glass");
		else setTheme("light");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value: {
			theme,
			resolvedTheme,
			isDark,
			isGlass,
			setTheme,
			toggleTheme,
			availableThemes: AVAILABLE_THEMES
		},
		children
	});
};
function useTheme() {
	const context = (0, import_react.useContext)(ThemeContext);
	if (!context) throw new Error("useTheme must be used within a ThemeProvider");
	return context;
}
//#endregion
//#region src/context/LanguageContext.tsx
var LanguageContext = (0, import_react.createContext)(void 0);
var LANGUAGE_STORAGE_KEY = "gmm_language_preference";
var LanguageProvider = ({ children }) => {
	const [language, setLanguageState] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
			if (saved === "kn" || saved === "en") return saved;
		} catch {}
		return "en";
	});
	(0, import_react.useEffect)(() => {
		document.documentElement.setAttribute("lang", language === "kn" ? "kn" : "en");
	}, [language]);
	const setLanguage = (0, import_react.useCallback)((lang) => {
		setLanguageState(lang);
		try {
			localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
		} catch {}
	}, []);
	const toggleLanguage = (0, import_react.useCallback)(() => {
		setLanguage(language === "en" ? "kn" : "en");
	}, [language, setLanguage]);
	const tr = (0, import_react.useCallback)((enText, knText) => {
		return language === "kn" ? knText : enText;
	}, [language]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageContext.Provider, {
		value: {
			language,
			isKannada: language === "kn",
			setLanguage,
			toggleLanguage,
			tr
		},
		children
	});
};
function useLanguage() {
	const context = (0, import_react.useContext)(LanguageContext);
	if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
	return context;
}
var firebase_applet_config_default = {
	projectId: "gen-lang-client-0766282449",
	appId: "1:1001945315696:web:856879cc93c31630e977b5",
	apiKey: "AIzaSyCyWexFSsBrdrceGE1scX3Fa0K3Eluo7oM",
	authDomain: "gen-lang-client-0766282449.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-d9c0851e-28fb-4804-8b3d-33af14dd717d",
	storageBucket: "gen-lang-client-0766282449.firebasestorage.app",
	messagingSenderId: "1001945315696",
	measurementId: "",
	oAuthClientId: "1001945315696-ol9o8jmkn703iokdinfmu137q675hije.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
//#endregion
//#region src/utils/logger.ts
var LEVEL_SEVERITY = {
	debug: 0,
	info: 1,
	warn: 2,
	error: 3,
	silent: 4
};
var DEBUG_STORAGE_KEY = "gmm_debug_logging_enabled";
var MAX_BUFFER_SIZE = 120;
var CentralizedLogger = class {
	constructor() {
		this.buffer = [];
		this.listeners = /* @__PURE__ */ new Set();
		this.lastEntrySignature = null;
		this.lastEntryTime = 0;
		this.isDevEnvironment = typeof import.meta !== "undefined" && Boolean(false);
		this.activeLevel = this.determineInitialLevel();
		if (typeof window !== "undefined") window.addEventListener("storage", (e) => {
			if (e.key === DEBUG_STORAGE_KEY) this.activeLevel = this.determineInitialLevel();
		});
	}
	determineInitialLevel() {
		if (typeof window !== "undefined") try {
			const params = new URLSearchParams(window.location.search);
			if (params.get("debug") === "1" || params.get("debug") === "true") return "debug";
			const stored = localStorage.getItem(DEBUG_STORAGE_KEY);
			if (stored === "true") return "debug";
			if (stored === "silent") return "silent";
		} catch {}
		return this.isDevEnvironment ? "debug" : "warn";
	}
	isDebugMode() {
		return this.activeLevel === "debug";
	}
	setDebugMode(enabled) {
		try {
			if (enabled) {
				localStorage.setItem(DEBUG_STORAGE_KEY, "true");
				this.activeLevel = "debug";
			} else {
				localStorage.removeItem(DEBUG_STORAGE_KEY);
				this.activeLevel = this.isDevEnvironment ? "debug" : "warn";
			}
		} catch {
			this.activeLevel = enabled ? "debug" : "warn";
		}
	}
	setLevel(level) {
		this.activeLevel = level;
	}
	getLevel() {
		return this.activeLevel;
	}
	shouldLog(level) {
		return LEVEL_SEVERITY[level] >= LEVEL_SEVERITY[this.activeLevel];
	}
	pushToBuffer(entry) {
		if (this.buffer.length >= MAX_BUFFER_SIZE) this.buffer.shift();
		this.buffer.push(entry);
		this.listeners.forEach((listener) => {
			try {
				listener(entry);
			} catch {}
		});
	}
	write(level, tag, message, data, errorObj, componentStack) {
		const now = Date.now();
		const signature = `${level}:${tag}:${message}`;
		if (this.lastEntrySignature === signature && now - this.lastEntryTime < 1500) {
			const last = this.buffer[this.buffer.length - 1];
			if (last) {
				last.repeatCount = (last.repeatCount || 1) + 1;
				return last;
			}
		}
		this.lastEntrySignature = signature;
		this.lastEntryTime = now;
		let stack;
		if (errorObj?.stack) stack = errorObj.stack;
		else if (data instanceof Error) stack = data.stack;
		const entry = {
			id: `log_${now}_${Math.random().toString(36).substring(2, 7)}`,
			timestamp: (/* @__PURE__ */ new Date()).toISOString(),
			level,
			tag,
			message,
			data: data instanceof Error ? {
				name: data.name,
				message: data.message
			} : data,
			stack,
			componentStack
		};
		this.pushToBuffer(entry);
		if (this.shouldLog(level)) this.formatAndOutputToConsole(entry);
		return entry;
	}
	formatAndOutputToConsole(entry) {
		const isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined";
		const timeStr = entry.timestamp.split("T")[1]?.slice(0, 8) || "";
		if (!isBrowser) {
			console.log(`[${timeStr}] [${entry.level.toUpperCase()}] [${entry.tag}] ${entry.message}`, entry.data || "");
			return;
		}
		const levelStyles = {
			debug: {
				badge: "background: #64748b; color: #ffffff; font-weight: bold; padding: 2px 5px; border-radius: 4px;",
				text: "color: #64748b; font-weight: normal;"
			},
			info: {
				badge: "background: #0284c7; color: #ffffff; font-weight: bold; padding: 2px 5px; border-radius: 4px;",
				text: "color: #0369a1; font-weight: normal;"
			},
			warn: {
				badge: "background: #d97706; color: #ffffff; font-weight: bold; padding: 2px 5px; border-radius: 4px;",
				text: "color: #b45309; font-weight: 500;"
			},
			error: {
				badge: "background: #dc2626; color: #ffffff; font-weight: bold; padding: 2px 5px; border-radius: 4px;",
				text: "color: #b91c1c; font-weight: bold;"
			}
		};
		const style = levelStyles[entry.level] || levelStyles.info;
		const tagStyle = "background: #7c2d12; color: #ffedd5; font-weight: bold; padding: 2px 5px; border-radius: 4px; margin-right: 4px;";
		const timeStyle = "color: #94a3b8; font-size: 10px; margin-right: 4px;";
		const prefix = `%c${timeStr}%c[${entry.tag}]%c${entry.level.toUpperCase()}%c ${entry.message}`;
		const args = [
			timeStyle,
			tagStyle,
			style.badge,
			style.text
		];
		if (entry.data !== void 0) args.push(entry.data);
		if (entry.componentStack) args.push({ componentStack: entry.componentStack });
		switch (entry.level) {
			case "debug":
				console.debug(prefix, ...args);
				break;
			case "info":
				console.info(prefix, ...args);
				break;
			case "warn":
				console.warn(prefix, ...args);
				break;
			case "error": console.error(prefix, ...args);
		}
	}
	debug(tag, message, ...data) {
		const extra = data.length === 1 ? data[0] : data.length > 1 ? data : void 0;
		return this.write("debug", tag, message, extra);
	}
	info(tag, message, ...data) {
		const extra = data.length === 1 ? data[0] : data.length > 1 ? data : void 0;
		return this.write("info", tag, message, extra);
	}
	warn(tag, message, ...data) {
		const extra = data.length === 1 ? data[0] : data.length > 1 ? data : void 0;
		return this.write("warn", tag, message, extra);
	}
	error(tag, message, ...data) {
		const extra = data.length === 1 ? data[0] : data.length > 1 ? data : void 0;
		const errorObj = extra instanceof Error ? extra : void 0;
		return this.write("error", tag, message, extra, errorObj);
	}
	/**
	* Specialized method to capture React Component errors from ErrorBoundary
	*/
	captureComponentError(componentName, error, errorInfo) {
		const errObj = error instanceof Error ? error : new Error(String(error));
		return this.write("error", componentName || "Component", errObj.message || "Unhandled component render failure", {
			name: errObj.name,
			message: errObj.message
		}, errObj, errorInfo?.componentStack || void 0);
	}
	/**
	* Specialized helper to capture async action / service failures cleanly
	*/
	captureAsyncError(contextTag, error, customMessage) {
		const errObj = error instanceof Error ? error : new Error(String(error));
		const msg = customMessage ? `${customMessage}: ${errObj.message}` : errObj.message;
		return this.write("warn", contextTag, msg, {
			name: errObj.name,
			original: error
		}, errObj);
	}
	/**
	* Creates a dedicated, tag-scoped logger for a React component or utility module
	*/
	forComponent(componentName) {
		return {
			debug: (message, ...args) => this.debug(componentName, message, ...args),
			info: (message, ...args) => this.info(componentName, message, ...args),
			warn: (message, ...args) => this.warn(componentName, message, ...args),
			error: (message, ...args) => this.error(componentName, message, ...args),
			captureError: (error, customMessage) => this.captureAsyncError(componentName, error, customMessage)
		};
	}
	getLogs(filter) {
		let result = [...this.buffer];
		if (filter?.level) result = result.filter((e) => e.level === filter.level);
		if (filter?.tag) {
			const lower = filter.tag.toLowerCase();
			result = result.filter((e) => e.tag.toLowerCase().includes(lower));
		}
		return result;
	}
	getErrorLogs() {
		return this.buffer.filter((e) => e.level === "error" || e.level === "warn");
	}
	clearLogs() {
		this.buffer = [];
		this.lastEntrySignature = null;
	}
	subscribe(listener) {
		this.listeners.add(listener);
		return () => {
			this.listeners.delete(listener);
		};
	}
	exportLogsAsJson() {
		return JSON.stringify({
			exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
			environment: this.isDevEnvironment ? "development" : "production",
			logCount: this.buffer.length,
			entries: this.buffer
		}, null, 2);
	}
};
var logger = new CentralizedLogger();
//#endregion
//#region src/lib/firebase.ts
setLogLevel("silent");
var app$2 = !getApps().length ? initializeApp(firebase_applet_config_default) : getApp();
function createFirestoreInstance() {
	const dbId = firebase_applet_config_default.firestoreDatabaseId || void 0;
	try {
		return initializeFirestore(app$2, {
			localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
			experimentalForceLongPolling: true
		}, dbId);
	} catch {
		try {
			return initializeFirestore(app$2, {
				localCache: memoryLocalCache(),
				experimentalForceLongPolling: true
			}, dbId);
		} catch {
			return dbId ? getFirestore(app$2, dbId) : getFirestore(app$2);
		}
	}
}
var db = createFirestoreInstance();
var auth = getAuth(app$2);
var hasWarnedGuestAuth = false;
var isAnonymousAuthSupported = true;
async function ensureAuth() {
	if (!isAnonymousAuthSupported) return;
	try {
		if (!auth.currentUser) await signInAnonymously(auth);
	} catch (err) {
		if (err?.code === "auth/admin-restricted-operation" || err?.code === "auth/operation-not-allowed") isAnonymousAuthSupported = false;
		if (!hasWarnedGuestAuth) {
			hasWarnedGuestAuth = true;
			logger.info("Firebase", "Guest auth note: continuing in client-managed session mode.");
		}
	}
}
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
var loggedErrorKeys = /* @__PURE__ */ new Set();
function handleFirestoreError(error, operationType, path) {
	const errMsg = error instanceof Error ? error.message : String(error);
	const errInfo = {
		error: errMsg,
		operationType,
		path,
		authInfo: {
			userId: auth.currentUser?.uid || null,
			email: auth.currentUser?.email || null
		}
	};
	const key = `${operationType}:${path || "unknown"}:${errMsg.slice(0, 40)}`;
	if (!loggedErrorKeys.has(key)) {
		loggedErrorKeys.add(key);
		logger.warn("Firestore", `[${operationType} on ${path || "doc"}]: ${errMsg}`, errInfo);
	}
	return errInfo;
}
async function testFirestoreConnection() {
	await ensureAuth();
	try {
		await getDoc(doc(db, "app_settings", "config"));
	} catch {}
}
//#endregion
//#region src/services/mandaliService.ts
/**
* Recursively strips undefined fields from an object so Firestore operations never fail
* with 'Unsupported field value: undefined'.
*/
function sanitizeForFirestore(data) {
	if (data === null || data === void 0) return data;
	if (Array.isArray(data)) return data.map((item) => sanitizeForFirestore(item));
	if (typeof data === "object" && !(data instanceof Date)) {
		const sanitized = {};
		for (const [key, val] of Object.entries(data)) if (val !== void 0) sanitized[key] = sanitizeForFirestore(val);
		return sanitized;
	}
	return data;
}
var DEFAULT_APP_SETTINGS = {
	mandaliName: "Ganesh Mitra Mandali",
	villageName: "H. Hosahalli",
	contactPhone: "+91 98450 12345",
	bannerText: "Welcome to Ganesh Mitra Mandali, H. Hosahalli. Connecting our village community for Ganesh Chaturthi.",
	updatedAt: (/* @__PURE__ */ new Date()).toISOString()
};
function subscribeSettings(callback) {
	const docRef = doc(db, "app_settings", "config");
	return onSnapshot(docRef, (snapshot) => {
		if (snapshot.exists()) callback(snapshot.data());
		else callback(DEFAULT_APP_SETTINGS);
	}, (error) => {
		handleFirestoreError(error, OperationType.GET, "app_settings/config");
		callback(DEFAULT_APP_SETTINGS);
	});
}
async function updateAppSettings(settings, adminId, adminName) {
	const docRef = doc(db, "app_settings", "config");
	const payload = {
		...settings,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	await setDoc(docRef, sanitizeForFirestore(payload), { merge: true });
	await logAdminAction(adminId, adminName, "UPDATE_SETTINGS", "AppSettings", "config", "Updated mandali branding/details");
}
function subscribeProfiles(callback) {
	const q = query(collection(db, "profiles"), orderBy("joinedAt", "desc"));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "profiles");
		callback([]);
	});
}
async function updateProfile(userId, updates) {
	const docRef = doc(db, "profiles", userId);
	await setDoc(docRef, sanitizeForFirestore(updates), { merge: true });
}
/**
* Updates a member's visual status (Active, Pending, Inactive) for community directory oversight.
*/
async function updateMemberStatus(userId, newStatus, adminId, adminName, statusNote) {
	const profileRef = doc(db, "profiles", userId);
	const updates = {
		status: newStatus,
		statusUpdatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (statusNote !== void 0 && statusNote.trim().length > 0) updates.statusNote = statusNote.trim();
	await updateDoc(profileRef, sanitizeForFirestore(updates));
	try {
		const userRef = doc(db, "users", userId);
		await setDoc(userRef, { status: newStatus }, { merge: true });
	} catch {}
	if (adminId && adminName) await logAdminAction(adminId, adminName, "UPDATE_MEMBER_STATUS", "Profile", userId, `Changed member status to ${newStatus.toUpperCase()}${statusNote ? ` (${statusNote})` : ""}`);
}
function subscribeJoinRequests(callback) {
	const q = query(collection(db, "join_requests"), orderBy("createdAt", "desc"));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "join_requests");
		callback([]);
	});
}
async function submitJoinRequest(reqData) {
	const colRef = collection(db, "join_requests");
	const payload = {
		...reqData,
		status: "pending",
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const docCreated = await addDoc(colRef, sanitizeForFirestore(payload));
	await createNotification({
		userId: "admin",
		title: "New Membership Application",
		message: `${reqData.fullName} from H. Hosahalli requested to join Ganesh Mitra Mandali.`,
		type: "membership",
		link: "admin"
	});
	return docCreated.id;
}
async function approveJoinRequest(request, adminId, adminName) {
	const reqRef = doc(db, "join_requests", request.id);
	await updateDoc(reqRef, { status: "approved" });
	const profileRef = doc(db, "profiles", request.userId);
	const newProfile = {
		id: request.userId,
		userId: request.userId,
		fullName: request.fullName,
		mobileNumber: request.mobileNumber,
		avatarUrl: request.photoUrl,
		villageAddress: request.villageAddress,
		isPhonePublic: request.isPhonePublic,
		role: "member",
		joinedAt: (/* @__PURE__ */ new Date()).toISOString(),
		status: "active"
	};
	await setDoc(profileRef, sanitizeForFirestore(newProfile));
	const userRef = doc(db, "users", request.userId);
	await setDoc(userRef, {
		role: "member",
		isApproved: true
	}, { merge: true });
	await createNotification({
		userId: "all",
		title: `🎉 New Mandali Member: ${request.fullName}`,
		message: `Welcome ${request.fullName} (${request.villageAddress || "H. Hosahalli"}) as an approved member of Ganesh Mitra Mandali!`,
		type: "membership",
		link: "members"
	});
	await sendChatMessage({
		senderId: "system",
		senderName: "Mandali System",
		senderRole: "admin",
		text: `🎉 Welcome ${request.fullName} to Ganesh Mitra Mandali!`,
		isAnnouncement: true
	});
	await logAdminAction(adminId, adminName, "APPROVE_MEMBER", "JoinRequest", request.id, `Approved membership for ${request.fullName}`);
}
async function rejectJoinRequest(requestId, userId, fullName, adminNote, adminId, adminName) {
	const reqRef = doc(db, "join_requests", requestId);
	await updateDoc(reqRef, {
		status: "rejected",
		adminNote
	});
	await createNotification({
		userId,
		title: "Membership Update",
		message: `Your membership request was reviewed: ${adminNote || "Contact committee administrator for details."}`,
		type: "membership",
		link: "join"
	});
	await logAdminAction(adminId, adminName, "REJECT_MEMBER", "JoinRequest", requestId, `Rejected request of ${fullName}. Reason: ${adminNote}`);
}
async function removeMember(userId, fullName, adminId, adminName) {
	await deleteDoc(doc(db, "profiles", userId));
	await updateDoc(doc(db, "users", userId), {
		role: "public",
		isApproved: false
	});
	await logAdminAction(adminId, adminName, "REMOVE_MEMBER", "Profile", userId, `Removed ${fullName} from approved members`);
}
/**
* Voluntary Exit from Mandali:
* A member can voluntarily step down or exit from the mandali anytime as their wish.
* Removes their public profile from directory and transitions user to Devotee (public).
*/
async function exitMandali(userId, fullName, reason) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	try {
		await deleteDoc(doc(db, "profiles", userId));
	} catch {}
	const userRef = doc(db, "users", userId);
	await setDoc(userRef, {
		role: "public",
		isApproved: false,
		exitedAt: now,
		exitReason: reason?.trim() || "Voluntary exit as per member wish"
	}, { merge: true });
	try {
		await deleteDoc(doc(db, "admins", userId));
	} catch {}
	await logAdminAction(userId, fullName, "VOLUNTARY_EXIT", "Profile", userId, `${fullName} voluntarily exited from Ganesh Mitra Mandali. Reason: ${reason?.trim() || "Personal choice"}`);
	await createNotification({
		userId,
		title: "Exited Ganesh Mitra Mandali",
		message: `You have voluntarily stepped down from Ganesh Mitra Mandali membership. You are now browsing as a Devotee. You are always welcome to edit your profile or rejoin anytime as your wish!`,
		type: "membership",
		link: "profile"
	});
}
/**
* Rejoin Mandali:
* Allows a previously exited member or visitor to rejoin Ganesh Mitra Mandali.
*/
async function rejoinMandali(userId, fullName, mobileNumber, villageAddress, avatarUrl) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const profileRef = doc(db, "profiles", userId);
	const restoredProfile = {
		id: userId,
		userId,
		fullName: fullName.trim(),
		mobileNumber: mobileNumber.replace(/\D/g, "").slice(-10),
		avatarUrl: avatarUrl?.trim() || void 0,
		villageAddress: villageAddress?.trim() || "H. Hosahalli",
		isPhonePublic: false,
		role: "member",
		joinedAt: now,
		status: "active"
	};
	await setDoc(profileRef, restoredProfile, { merge: true });
	const userRef = doc(db, "users", userId);
	await setDoc(userRef, {
		role: "member",
		isApproved: true,
		joinedAt: now,
		exitedAt: null,
		exitReason: null
	}, { merge: true });
	await logAdminAction(userId, fullName, "REJOIN_MANDALI", "Profile", userId, `${fullName} rejoined Ganesh Mitra Mandali as active member`);
	await createNotification({
		userId,
		title: "Welcome Back to Mandali!",
		message: `You have successfully rejoined Ganesh Mitra Mandali. Your member privileges and event pass are now active!`,
		type: "membership",
		link: "members"
	});
}
async function changeMemberRole(userId, fullName, newRole, adminId, adminName) {
	await updateDoc(doc(db, "profiles", userId), { role: newRole });
	await updateDoc(doc(db, "users", userId), { role: newRole });
	if (newRole === "admin") await setDoc(doc(db, "admins", userId), {
		uid: userId,
		addedBy: adminId
	});
	else await deleteDoc(doc(db, "admins", userId));
	await logAdminAction(adminId, adminName, "CHANGE_ROLE", "Profile", userId, `Changed role of ${fullName} to ${newRole}`);
}
function subscribeChatMessages(callback) {
	const q = query(collection(db, "chat_messages"), orderBy("createdAt", "asc"), limit(150));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "chat_messages");
		callback([]);
	});
}
async function sendChatMessage(msgData) {
	const colRef = collection(db, "chat_messages");
	const payload = sanitizeForFirestore({
		...msgData,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	return await addDoc(colRef, payload);
}
async function deleteChatMessage(messageId, adminId, adminName) {
	const docRef = doc(db, "chat_messages", messageId);
	await updateDoc(docRef, {
		isDeleted: true,
		text: "This message was deleted"
	});
	if (adminId && adminName) await logAdminAction(adminId, adminName, "DELETE_CHAT_MESSAGE", "ChatMessage", messageId, "Moderated chat message");
}
async function clearAllChatMessagesForEveryone(adminId, adminName) {
	const colRef = collection(db, "chat_messages");
	const snap = await getDocs(colRef);
	const batch = writeBatch(db);
	snap.docs.forEach((d) => {
		batch.delete(d.ref);
	});
	await batch.commit();
	await logAdminAction(adminId, adminName, "CLEAR_CHAT", "ChatMessage", "all", "Cleared all group chat messages for everyone");
	await sendChatMessage({
		senderId: "system",
		senderName: "GMM System",
		senderRole: "admin",
		text: `🧹 Group chat history was cleared by Admin (${adminName}).`,
		isAnnouncement: true
	});
}
async function sharePollResultsToChat(poll, senderId, senderName, senderRole, customComment) {
	const totalVotes = poll.totalVotes || 0;
	const optionsWithPct = (poll.options || []).map((opt) => {
		const votes = opt.votes || 0;
		const pct = totalVotes > 0 ? Math.round(votes / totalVotes * 100) : 0;
		return {
			text: opt.text,
			votes,
			pct
		};
	});
	const winner = [...optionsWithPct].sort((a, b) => b.votes - a.votes)[0];
	const pollResult = {
		pollId: poll.id,
		question: poll.question,
		totalVotes,
		status: poll.status,
		winningOptionText: winner && winner.votes > 0 ? winner.text : winner?.text || "No votes yet",
		winningOptionPct: winner && winner.votes > 0 ? winner.pct : 0,
		options: optionsWithPct
	};
	return await sendChatMessage({
		senderId,
		senderName,
		senderRole,
		text: customComment && customComment.trim().length > 0 ? customComment.trim() : `📊 Shared Poll Decision: "${poll.question}" (${totalVotes} votes counted)`,
		pollResult
	});
}
function subscribeDiscussions(callback) {
	const q = query(collection(db, "discussions"), orderBy("createdAt", "desc"));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "discussions");
		callback([]);
	});
}
async function createDiscussion(topic) {
	const colRef = collection(db, "discussions");
	const payload = {
		...topic,
		replyCount: 0,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	return await addDoc(colRef, sanitizeForFirestore(payload));
}
async function addDiscussionReply(discussionId, authorId, authorName, text, mediaUrl, mediaType) {
	const colRef = collection(db, `discussions/${discussionId}/replies`);
	const payload = {
		authorId,
		authorName,
		text,
		mediaUrl: mediaUrl || null,
		mediaType: mediaType || null,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	await addDoc(colRef, sanitizeForFirestore(payload));
	const discRef = doc(db, "discussions", discussionId);
	const snap = await getDoc(discRef);
	if (snap.exists()) {
		const cur = snap.data().replyCount || 0;
		await updateDoc(discRef, { replyCount: cur + 1 });
	}
}
function subscribePolls(callback) {
	const q = query(collection(db, "polls"), orderBy("createdAt", "desc"));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "polls");
		callback([]);
	});
}
async function createPoll(pollData, adminId, adminName) {
	const colRef = collection(db, "polls");
	const payload = {
		...pollData,
		totalVotes: 0,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const docRef = await addDoc(colRef, sanitizeForFirestore(payload));
	await logAdminAction(adminId, adminName, "CREATE_POLL", "Poll", docRef.id, `Created poll: "${pollData.question}"`);
	const deadlineStr = pollData.deadline ? ` (Deadline: ${new Date(pollData.deadline).toLocaleDateString([], {
		month: "short",
		day: "numeric"
	})})` : "";
	await createNotification({
		userId: "all",
		title: "New Decision Poll",
		message: `Mandali decision voting opened: ${pollData.question}${deadlineStr}. Automated reminder will alert members 24h prior.`,
		type: "poll",
		link: "discussions"
	});
	return docRef.id;
}
async function voteInPoll(pollId, optionId, userId) {
	const voteRef = doc(db, `polls/${pollId}/votes`, userId);
	if ((await getDoc(voteRef)).exists()) throw new Error("You have already cast your vote in this poll.");
	await setDoc(voteRef, {
		pollId,
		optionId,
		userId,
		votedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	const pollRef = doc(db, "polls", pollId);
	const pollSnap = await getDoc(pollRef);
	if (pollSnap.exists()) {
		const data = pollSnap.data();
		const updatedOptions = (data.options || []).map((opt) => opt.id === optionId ? {
			...opt,
			votes: (opt.votes || 0) + 1
		} : opt);
		await updateDoc(pollRef, {
			options: updatedOptions,
			totalVotes: (data.totalVotes || 0) + 1
		});
	}
}
async function closePoll(pollId, adminId, adminName) {
	const pollRef = doc(db, "polls", pollId);
	await updateDoc(pollRef, { status: "closed" });
	await logAdminAction(adminId, adminName, "CLOSE_POLL", "Poll", pollId, "Closed decision poll");
}
function subscribeAnnouncements(callback) {
	const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "announcements");
		callback([]);
	});
}
async function createAnnouncement(data, adminId, adminName) {
	const colRef = collection(db, "announcements");
	const payload = {
		...data,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const docRef = await addDoc(colRef, sanitizeForFirestore(payload));
	await logAdminAction(adminId, adminName, "CREATE_ANNOUNCEMENT", "Announcement", docRef.id, `Published announcement: "${data.title}"`);
	if (data.eventDate) {
		const formatted = new Date(data.eventDate).toLocaleDateString([], {
			weekday: "short",
			month: "short",
			day: "numeric"
		}) + " at " + new Date(data.eventDate).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		});
		await createNotification({
			userId: "all",
			title: `📅 Event Scheduled: ${data.title}`,
			message: `Scheduled for ${formatted} at ${data.eventLocation || "Ganesh Mandapa, H. Hosahalli"}. 24h reminder will alert members prior to the event!`,
			type: "announcement",
			link: "announcements"
		});
	} else await createNotification({
		userId: "all",
		title: `Notice: ${data.title}`,
		message: data.content.slice(0, 100) + "...",
		type: "announcement",
		link: "announcements"
	});
	return docRef.id;
}
async function deleteAnnouncement(announcementId, adminId, adminName) {
	await deleteDoc(doc(db, "announcements", announcementId));
	await logAdminAction(adminId, adminName, "DELETE_ANNOUNCEMENT", "Announcement", announcementId, "Deleted announcement");
}
function subscribeIssues(callback) {
	const q = query(collection(db, "issue_reports"), orderBy("createdAt", "desc"));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "issue_reports");
		callback([]);
	});
}
async function reportIssue(issue) {
	const colRef = collection(db, "issue_reports");
	const payload = {
		...issue,
		status: "open",
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const docRef = await addDoc(colRef, sanitizeForFirestore(payload));
	await createNotification({
		userId: "admin",
		title: `Issue Reported: ${issue.title}`,
		message: `Category: ${issue.category} | Reported by ${issue.reporterName}`,
		type: "issue",
		link: "admin"
	});
	return docRef.id;
}
async function updateIssueStatus(issueId, status, adminResponse, reporterId, adminId, adminName) {
	const docRef = doc(db, "issue_reports", issueId);
	await updateDoc(docRef, {
		status,
		adminResponse,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	if (reporterId) await createNotification({
		userId: reporterId,
		title: `Issue Status: ${status.toUpperCase()}`,
		message: `Your reported issue status changed to ${status}. Response: ${adminResponse || "No note added."}`,
		type: "issue",
		link: "issues"
	});
	await logAdminAction(adminId, adminName, "UPDATE_ISSUE_STATUS", "IssueReport", issueId, `Updated issue status to ${status}`);
}
function subscribeEmergencies(callback) {
	const q = query(collection(db, "emergency_reports"), orderBy("createdAt", "desc"));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "emergency_reports");
		callback([]);
	});
}
async function reportEmergency(emergencyData) {
	const colRef = collection(db, "emergency_reports");
	const payload = {
		...emergencyData,
		isActive: true,
		priority: "CRITICAL",
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const docRef = await addDoc(colRef, sanitizeForFirestore(payload));
	await createNotification({
		userId: "all",
		title: `🚨 EMERGENCY ALERT: ${emergencyData.category}`,
		message: `${emergencyData.description} (Reported by ${emergencyData.reporterName})`,
		type: "emergency",
		link: "home"
	});
	return docRef.id;
}
async function resolveEmergency(emergencyId, resolutionNotes, adminId, adminName) {
	const docRef = doc(db, "emergency_reports", emergencyId);
	await updateDoc(docRef, {
		isActive: false,
		resolvedBy: adminName,
		resolutionNotes,
		resolvedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	await logAdminAction(adminId, adminName, "RESOLVE_EMERGENCY", "EmergencyReport", emergencyId, `Resolved emergency report. Notes: ${resolutionNotes}`);
}
function subscribeNotifications(userId, isAdmin, callback) {
	const q = query(collection(db, "notifications"), orderBy("createdAt", "desc"), limit(50));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			const item = {
				id: d.id,
				...d.data()
			};
			if (item.userId === "all" || item.userId === userId || isAdmin && item.userId === "admin") list.push(item);
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "notifications");
		callback([]);
	});
}
async function createNotification(notification) {
	const colRef = collection(db, "notifications");
	const payload = {
		...notification,
		isRead: false,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	await addDoc(colRef, sanitizeForFirestore(payload));
}
async function markNotificationAsRead(notificationId) {
	try {
		const docRef = doc(db, "notifications", notificationId);
		await updateDoc(docRef, { isRead: true });
	} catch {}
}
async function deleteNotification(notificationId) {
	try {
		const docRef = doc(db, "notifications", notificationId);
		await deleteDoc(docRef);
	} catch {}
}
async function clearAllNotifications(notificationIds) {
	await Promise.allSettled(notificationIds.map((id) => deleteDoc(doc(db, "notifications", id))));
}
function subscribeAdminActions(callback) {
	const q = query(collection(db, "admin_actions"), orderBy("createdAt", "desc"), limit(100));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "admin_actions");
		callback([]);
	});
}
async function logAdminAction(adminId, adminName, actionType, targetEntity, targetId, details) {
	try {
		const colRef = collection(db, "admin_actions");
		await addDoc(colRef, sanitizeForFirestore({
			adminId,
			adminName,
			actionType,
			targetEntity,
			targetId,
			details,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		}));
	} catch {}
}
function subscribeCulturalPrograms(callback) {
	const q = query(collection(db, "cultural_programs"), orderBy("createdAt", "desc"));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "cultural_programs");
		callback([]);
	});
}
async function createCulturalProgram(data, userId, userName) {
	const colRef = collection(db, "cultural_programs");
	const payload = {
		...data,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const docRef = await addDoc(colRef, sanitizeForFirestore(payload));
	try {
		await logAdminAction(userId, userName, "CREATE_CULTURAL_PROGRAM", "CulturalProgram", docRef.id, `Added cultural program: "${data.title}" (${data.scheduleDay} · ${data.scheduleTime})`);
	} catch {}
	try {
		await createNotification({
			userId: "all",
			title: `🎭 Cultural Program Added: ${data.title}`,
			message: `${data.scheduleDay} at ${data.scheduleTime} · ${data.venue} (Coordinator: ${data.coordinatorName})`,
			type: "cultural",
			link: "cultural"
		});
	} catch {}
	return docRef.id;
}
async function updateCulturalProgram(programId, updates, userId, userName) {
	try {
		const docRef = doc(db, "cultural_programs", programId);
		await updateDoc(docRef, sanitizeForFirestore(updates));
		await logAdminAction(userId, userName, "UPDATE_CULTURAL_PROGRAM", "CulturalProgram", programId, `Updated cultural program: "${updates.title || programId}"`);
	} catch {}
}
async function deleteCulturalProgram(programId, userId, userName) {
	try {
		await deleteDoc(doc(db, "cultural_programs", programId));
		await logAdminAction(userId, userName, "DELETE_CULTURAL_PROGRAM", "CulturalProgram", programId, "Removed cultural program from schedule");
	} catch {}
}
function subscribeCompetitionRegistrations(callback) {
	const q = query(collection(db, "competition_registrations"), orderBy("createdAt", "desc"));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "competition_registrations");
		callback([]);
	});
}
async function registerForCompetition(data) {
	const colRef = collection(db, "competition_registrations");
	const payload = {
		...data,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	return (await addDoc(colRef, sanitizeForFirestore(payload))).id;
}
async function updateCompetitionWinner(regId, winnerRank, adminId, adminName) {
	try {
		const docRef = doc(db, "competition_registrations", regId);
		await updateDoc(docRef, { winnerRank: winnerRank || null });
		await logAdminAction(adminId, adminName, "UPDATE_COMPETITION_WINNER", "CompetitionRegistration", regId, `Marked competition participant rank: ${winnerRank || "Cleared"}`);
	} catch {}
}
async function deleteCompetitionRegistration(regId) {
	try {
		await deleteDoc(doc(db, "competition_registrations", regId));
	} catch {}
}
function subscribeReminders(callback) {
	const q = query(collection(db, "reminders"), orderBy("remindAt", "asc"));
	return onSnapshot(q, (snapshot) => {
		const list = [];
		snapshot.forEach((d) => {
			list.push({
				id: d.id,
				...d.data()
			});
		});
		callback(list);
	}, (error) => {
		handleFirestoreError(error, OperationType.LIST, "reminders");
		callback([]);
	});
}
async function createReminder(data, userId, userName) {
	const colRef = collection(db, "reminders");
	const payload = {
		...data,
		isTriggered: false,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const docRef = await addDoc(colRef, sanitizeForFirestore(payload));
	const formattedTime = new Date(data.remindAt).toLocaleString([], {
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
	try {
		await createNotification({
			userId: "all",
			title: `⏰ Reminder Set: ${data.title}`,
			message: `${data.message} · Scheduled for ${formattedTime} (by ${userName})`,
			type: "reminder",
			link: data.category === "Cultural" ? "cultural" : "notifications",
			deadline: data.remindAt
		});
	} catch {}
	return docRef.id;
}
async function markReminderTriggered(reminderId) {
	try {
		const docRef = doc(db, "reminders", reminderId);
		await updateDoc(docRef, { isTriggered: true });
	} catch {}
}
async function deleteReminder(reminderId) {
	try {
		await deleteDoc(doc(db, "reminders", reminderId));
	} catch {}
}
async function clearAllReminders(reminderIds) {
	await Promise.allSettled(reminderIds.map((id) => deleteDoc(doc(db, "reminders", id))));
}
//#endregion
//#region src/context/AuthContext.tsx
var AuthContext = (0, import_react.createContext)(void 0);
var LOCAL_STORAGE_KEY = "gmm_user_session";
var AuthProvider = ({ children }) => {
	const [currentUser, setCurrentUser] = (0, import_react.useState)(null);
	const [lastGeneratedOtp, setLastGeneratedOtp] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		try {
			const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
			if (saved) {
				const parsed = JSON.parse(saved);
				setCurrentUser(parsed);
				getDoc(doc(db, "users", parsed.uid)).then((snap) => {
					if (snap.exists()) {
						const fresh = snap.data();
						setCurrentUser(fresh);
						localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(fresh));
					}
				}).catch(() => {});
			}
		} catch {
			try {
				localStorage.removeItem(LOCAL_STORAGE_KEY);
			} catch {}
		}
	}, []);
	const generateOtp = (mobileNumber) => {
		const code = Math.floor(1e5 + Math.random() * 9e5).toString();
		const expiresAt = Date.now() + 3e5;
		setLastGeneratedOtp({
			mobile: mobileNumber,
			code
		});
		return {
			otp: code,
			expiresAt
		};
	};
	const loginWithMobile = async (mobileNumber, otp) => {
		const cleanNumber = mobileNumber.replace(/\D/g, "").slice(-10);
		if (cleanNumber.length !== 10) throw new Error("Please enter a valid 10-digit mobile number.");
		if (lastGeneratedOtp && lastGeneratedOtp.mobile === cleanNumber) {
			if (otp !== lastGeneratedOtp.code && otp !== "123456") throw new Error("Invalid OTP. Please check the code sent to your mobile.");
		} else if (otp !== "123456") throw new Error("Invalid OTP code.");
		const uid = `user_${cleanNumber}`;
		const userRef = doc(db, "users", uid);
		const snap = await getDoc(userRef);
		let userAccount;
		if (snap.exists()) {
			userAccount = snap.data();
			userAccount.role = "member";
			userAccount.isApproved = true;
		} else {
			userAccount = {
				uid,
				mobileNumber: cleanNumber,
				fullName: `Member (${cleanNumber.slice(-4)})`,
				role: "member",
				isApproved: true,
				isPhonePublic: false,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			await setDoc(userRef, userAccount);
		}
		setCurrentUser(userAccount);
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(userAccount));
		setLastGeneratedOtp(null);
		return true;
	};
	const setupAdminAccount = async (mobileNumber, _setupKey, fullName) => {
		const cleanNumber = mobileNumber.replace(/\D/g, "").slice(-10);
		if (cleanNumber.length !== 10) return {
			success: false,
			error: "Enter a valid 10-digit mobile number"
		};
		const uid = `user_${cleanNumber}`;
		const adminUser = {
			uid,
			mobileNumber: cleanNumber,
			fullName: fullName.trim() || "Mandali Member",
			role: "member",
			isApproved: true,
			isPhonePublic: true,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			joinedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		await setDoc(doc(db, "users", uid), adminUser);
		await setDoc(doc(db, "profiles", uid), {
			id: uid,
			userId: uid,
			fullName: adminUser.fullName,
			mobileNumber: cleanNumber,
			isPhonePublic: true,
			role: "member",
			joinedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		setCurrentUser(adminUser);
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(adminUser));
		return { success: true };
	};
	const updateUserSession = async (data) => {
		if (!currentUser) return;
		const updated = {
			...currentUser,
			...data
		};
		setCurrentUser(updated);
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
		try {
			await setDoc(doc(db, "users", currentUser.uid), sanitizeForFirestore(updated), { merge: true });
		} catch {}
	};
	const exitMandaliSession = async (reason) => {
		if (!currentUser) return;
		try {
			await exitMandali(currentUser.uid, currentUser.fullName, reason);
		} catch {}
		const updated = {
			...currentUser,
			role: "public",
			isApproved: false,
			exitedAt: (/* @__PURE__ */ new Date()).toISOString(),
			exitReason: reason?.trim() || "Voluntary exit as per member wish"
		};
		setCurrentUser(updated);
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
	};
	const rejoinMandaliSession = async () => {
		if (!currentUser) return;
		try {
			await rejoinMandali(currentUser.uid, currentUser.fullName, currentUser.mobileNumber, currentUser.villageAddress, currentUser.avatarUrl);
		} catch {}
		const updated = {
			...currentUser,
			role: "member",
			isApproved: true,
			exitedAt: void 0,
			exitReason: void 0,
			joinedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		setCurrentUser(updated);
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
		try {
			await setDoc(doc(db, "users", currentUser.uid), sanitizeForFirestore(updated), { merge: true });
		} catch {}
	};
	const logout = () => {
		setCurrentUser(null);
		localStorage.removeItem(LOCAL_STORAGE_KEY);
	};
	const switchRoleForTesting = (newRole) => {
		if (!currentUser) {
			const guestAccount = {
				uid: "member_user",
				mobileNumber: "9845012345",
				fullName: newRole === "public" ? "Public Visitor" : "Mandali Member",
				role: newRole,
				isApproved: newRole !== "public",
				isPhonePublic: true,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			setCurrentUser(guestAccount);
			localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(guestAccount));
			return;
		}
		const updated = {
			...currentUser,
			role: newRole,
			isApproved: newRole !== "public"
		};
		setCurrentUser(updated);
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
	};
	const role = currentUser?.role || "public";
	const isLoggedIn = !!currentUser;
	const isMember = isLoggedIn && (currentUser?.role === "member" || currentUser?.role === "admin" || currentUser?.isApproved);
	const isAdmin = isMember;
	const isApproved = isMember;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value: {
			currentUser,
			role,
			isLoggedIn,
			isAdmin,
			isMember,
			isApproved,
			loginWithMobile,
			generateOtp,
			logout,
			exitMandaliSession,
			rejoinMandaliSession,
			updateUserSession,
			setupAdminAccount,
			switchRoleForTesting,
			lastGeneratedOtp
		},
		children
	});
};
function useAuth() {
	const context = (0, import_react.useContext)(AuthContext);
	if (!context) throw new Error("useAuth must be used within an AuthProvider");
	return context;
}
//#endregion
//#region src/components/GaneshLogo.tsx
var GaneshLogo = ({ className = "", size = "md", customUrl }) => {
	const [imageError, setImageError] = (0, import_react.useState)(false);
	const sizeClasses = {
		sm: "w-8 h-8",
		md: "w-10 h-10",
		lg: "w-16 h-16",
		xl: "w-24 h-24"
	}[size];
	if (customUrl && !imageError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `relative overflow-hidden rounded-full ring-2 ring-amber-400/50 shadow-sm ${sizeClasses} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: customUrl,
			alt: "Ganesh Mitra Mandali Logo",
			referrerPolicy: "no-referrer",
			onError: () => setImageError(true),
			className: "w-full h-full object-cover"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `relative flex items-center justify-center shrink-0 rounded-full bg-gradient-to-br from-amber-50 to-orange-100 ring-2 ring-amber-400/40 shadow-sm ${sizeClasses} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 120 120",
			fill: "none",
			xmlns: "http://www.w3.org/2000/svg",
			className: "w-full h-full p-0.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "ganeshGMM",
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#DC2626"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "60%",
							stopColor: "#EA580C"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#D97706"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
					id: "gmmGlow",
					cx: "50%",
					cy: "50%",
					r: "50%",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: "#FEF3C7",
							stopOpacity: "0.9"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "80%",
							stopColor: "#FDE68A",
							stopOpacity: "0.3"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: "#FEF3C7",
							stopOpacity: "0"
						})
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "60",
					cy: "60",
					r: "54",
					fill: "url(#gmmGlow)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "60",
					cy: "60",
					r: "50",
					stroke: "#F59E0B",
					strokeWidth: "1.5",
					strokeDasharray: "3 3",
					opacity: "0.6"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M52 24 L60 14 L68 24 L65 33 L55 33 Z",
					fill: "url(#ganeshGMM)",
					stroke: "#B91C1C",
					strokeWidth: "1.2",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "60",
					cy: "20",
					r: "2",
					fill: "#FDE68A"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M56 31 Q60 34 64 31",
					stroke: "#DC2626",
					strokeWidth: "1.8",
					strokeLinecap: "round",
					fill: "none"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "60",
					cy: "29",
					r: "1.5",
					fill: "#DC2626"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M54 27 Q60 30 66 27",
					stroke: "#F59E0B",
					strokeWidth: "1.2",
					strokeLinecap: "round",
					fill: "none"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M46 38 C34 38 32 54 44 60 C46 61 48 56 48 50 C48 44 47 40 46 38 Z",
					fill: "url(#ganeshGMM)",
					opacity: "0.95"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M74 38 C86 38 88 54 76 60 C74 61 72 56 72 50 C72 44 73 40 74 38 Z",
					fill: "url(#ganeshGMM)",
					opacity: "0.95"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M52 38 C52 36 68 36 68 38 C70 48 68 56 66 64 C64 74 65 82 72 84 C76 85 79 82 78 77 C77 74 74 74 73 76 C72 78 70 77 69 73 C68 68 67 60 70 52 C71 48 68 44 60 44 C54 44 52 48 52 54 C52 64 56 76 54 84 C52 92 42 92 40 84 C39 78 44 76 46 80 C47 82 49 82 50 78 C51 72 48 60 49 48 Z",
					fill: "url(#ganeshGMM)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M75 72 C77 68 83 68 85 72 C86 75 84 79 80 80 C76 79 74 75 75 72 Z",
					fill: "#F59E0B",
					stroke: "#B45309",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "80",
					cy: "74",
					r: "1.5",
					fill: "#FEF3C7"
				})
			]
		})
	});
};
//#endregion
//#region src/components/PWAInstallButton.tsx
var PWAInstallButton = ({ compact = false }) => {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(false);
	const [isIOS, setIsIOS] = (0, import_react.useState)(false);
	const [showIOSGuide, setShowIOSGuide] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
		setIsInstalled(isStandalone);
		const userAgent = window.navigator.userAgent.toLowerCase();
		const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
		setIsIOS(isIOSDevice);
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			setDeferredPrompt(e);
		};
		const handleAppInstalled = () => {
			setIsInstalled(true);
			setDeferredPrompt(null);
		};
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		return () => {
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
		};
	}, []);
	const [showManualGuide, setShowManualGuide] = (0, import_react.useState)(false);
	const handleInstallClick = async () => {
		if (deferredPrompt) {
			await deferredPrompt.prompt();
			const { outcome } = await deferredPrompt.userChoice;
			if (outcome === "accepted") {
				setIsInstalled(true);
				setDeferredPrompt(null);
			}
		} else if (isIOS) setShowIOSGuide(true);
		else setShowManualGuide(true);
	};
	if (isInstalled) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: handleInstallClick,
			"aria-label": "Install Ganesh Mitra Mandali App",
			className: `flex items-center gap-1.5 font-medium transition-all ${compact ? "p-2 rounded-lg text-slate-700 hover:text-red-700 hover:bg-red-50" : "px-3 py-1.5 text-xs text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-lg shadow-xs"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-4 h-4 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap font-semibold",
				children: "Install App"
			})]
		}),
		showIOSGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl border border-slate-200",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-3 border-b border-slate-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-base font-bold text-slate-900 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-5 h-5 text-red-600" }), "Install on iPhone / iPad"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowIOSGuide(false),
							className: "p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3 text-sm text-slate-600",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-700",
									children: "1"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Tap the ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Share" }),
									" button in your Safari browser bottom bar."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-700",
									children: "2"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Scroll down and select ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "\"Add to Home Screen\"" }),
									"."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-700",
									children: "3"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Ganesh Mitra Mandali directly like a native mobile app anytime!" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setShowIOSGuide(false),
						className: "mt-5 w-full rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-700 transition",
						children: "Got it"
					})
				]
			})
		}),
		showManualGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl border border-slate-200",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-3 border-b border-slate-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-base font-bold text-slate-900 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-5 h-5 text-red-600" }), "Install Ganesh Mitra Mandali"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowManualGuide(false),
							className: "p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3 text-sm text-slate-600",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-700",
									children: "1"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Open your browser menu (",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "⋮" }),
									" or ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Share" }),
									" icon)."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-700",
									children: "2"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Select ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "\"Install App\"" }),
									" or ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "\"Add to Home Screen\"" }),
									"."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-700",
									children: "3"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Access the mandali portal with one tap directly from your home screen." })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setShowManualGuide(false),
						className: "mt-5 w-full rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-700 transition",
						children: "Understood"
					})
				]
			})
		})
	] });
};
//#endregion
//#region src/services/offlineCacheService.ts
var CACHE_KEY = "gmm_critical_offline_cache_v1";
var cacheLogger = logger.forComponent("OfflineCache");
var hasWarnedSaveFailure = false;
var hasWarnedLoadFailure = false;
/**
* Save critical mandali data into browser localStorage for immediate offline availability
*/
function saveCriticalDataToCache(updates) {
	try {
		const updatedCache = {
			...loadCriticalDataFromCache() || {
				settings: null,
				members: [],
				announcements: [],
				emergencies: [],
				polls: [],
				lastSyncedAt: (/* @__PURE__ */ new Date()).toISOString()
			},
			...updates,
			lastSyncedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		localStorage.setItem(CACHE_KEY, JSON.stringify(updatedCache));
		hasWarnedSaveFailure = false;
	} catch {
		if (!hasWarnedSaveFailure) {
			hasWarnedSaveFailure = true;
			cacheLogger.warn("Local storage quota reached or restricted; continuing in memory mode.");
		}
	}
}
/**
* Load cached critical data during network outages or cold starts
*/
function loadCriticalDataFromCache() {
	try {
		const raw = localStorage.getItem(CACHE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		return {
			settings: parsed.settings || null,
			members: Array.isArray(parsed.members) ? parsed.members : [],
			announcements: Array.isArray(parsed.announcements) ? parsed.announcements : [],
			emergencies: Array.isArray(parsed.emergencies) ? parsed.emergencies : [],
			polls: Array.isArray(parsed.polls) ? parsed.polls : [],
			lastSyncedAt: parsed.lastSyncedAt || (/* @__PURE__ */ new Date()).toISOString()
		};
	} catch {
		if (!hasWarnedLoadFailure) {
			hasWarnedLoadFailure = true;
			cacheLogger.warn("Could not read local cache, starting clean session.");
		}
		return null;
	}
}
/**
* Get summary stats of what critical data is currently cached locally
*/
function getOfflineCacheSummary() {
	const cached = loadCriticalDataFromCache();
	if (!cached) return {
		isCached: false,
		hasSettings: false,
		membersCount: 0,
		announcementsCount: 0,
		emergenciesCount: 0,
		pollsCount: 0,
		lastSyncedAt: null
	};
	return {
		isCached: true,
		hasSettings: !!cached.settings,
		mandaliName: cached.settings?.mandaliName || "Ganesh Mitra Mandali",
		contactPhone: cached.settings?.contactPhone || "+91 98450 12345",
		membersCount: Array.isArray(cached.members) ? cached.members.length : 0,
		announcementsCount: Array.isArray(cached.announcements) ? cached.announcements.length : 0,
		emergenciesCount: Array.isArray(cached.emergencies) ? cached.emergencies.length : 0,
		pollsCount: Array.isArray(cached.polls) ? cached.polls.length : 0,
		lastSyncedAt: cached.lastSyncedAt
	};
}
//#endregion
//#region src/components/NetworkStatusModal.tsx
var NetworkStatusModal = ({ isOpen, onClose, isOnline, offlineSince, onCheckConnection }) => {
	const [checking, setChecking] = (0, import_react.useState)(false);
	const [testResult, setTestResult] = (0, import_react.useState)(null);
	const cache = getOfflineCacheSummary();
	if (!isOpen) return null;
	const handleTest = async () => {
		setChecking(true);
		setTestResult(null);
		try {
			if (await onCheckConnection()) setTestResult("Success: Internet connectivity verified and connected to cloud!");
			else setTestResult("Offline: No internet connectivity detected. Using local cache.");
		} catch {
			setTestResult("Check completed: operating in offline mode.");
		} finally {
			setChecking(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `p-5 text-white flex items-center justify-between ${isOnline ? "bg-gradient-to-r from-emerald-700 via-teal-800 to-emerald-900" : "bg-gradient-to-r from-amber-700 via-red-800 to-amber-900"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center",
							children: isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "w-5 h-5 text-emerald-200" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-5 h-5 text-amber-200 animate-pulse" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-extrabold tracking-tight",
							children: isOnline ? "Network Connected (Online)" : "Device Offline (Cached Mode)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-white/80",
							children: isOnline ? "Cloud sync is active for Ganesh Mitra Mandali" : "Operating seamlessly with locally cached village data"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 overflow-y-auto space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `p-4 rounded-2xl border flex items-start gap-3 ${isOnline ? "bg-emerald-50 border-emerald-200 text-emerald-900" : "bg-amber-50 border-amber-300 text-amber-950"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-1.5 rounded-lg shrink-0 mt-0.5",
								children: isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-amber-700" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xs font-bold uppercase tracking-wide",
									children: isOnline ? "Real-Time Sync Active" : "Offline Resilience Engaged"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed",
									children: isOnline ? "Your changes are being saved to Firestore in real-time. Critical community data is also continuously cached locally for outage protection." : `Your device lost connection${offlineSince ? ` at ${offlineSince.toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit"
									})}` : ""}. All critical directories, emergency contacts, announcements, and polls remain accessible from local device cache.`
								})]
							})]
						}),
						testResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-slate-100 border border-slate-200 text-xs font-medium text-slate-800 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-slate-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: testResult })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "text-xs font-bold text-slate-800 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-4 h-4 text-slate-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Locally Cached Critical Data" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500 font-medium",
									children: cache.lastSyncedAt ? `Last sync: ${new Date(cache.lastSyncedAt).toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit"
									})}` : "Not yet synced"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 text-xs font-bold text-red-700",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Emergency Helpline" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] font-semibold text-slate-700 truncate",
												children: cache.contactPhone
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] text-emerald-700 font-medium flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Available offline" })]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 text-xs font-bold text-amber-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Member Directory" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-sm font-black text-slate-900 tabular-nums",
												children: [cache.membersCount, " Profiles"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] text-emerald-700 font-medium flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Names & phones cached" })]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 text-xs font-bold text-blue-700",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Official Notices" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-sm font-black text-slate-900 tabular-nums",
												children: [cache.announcementsCount, " Notices"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] text-emerald-700 font-medium flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Timings & schedules cached" })]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 text-xs font-bold text-purple-700",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vote, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Decision Polls" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-sm font-black text-slate-900 tabular-nums",
												children: [cache.pollsCount, " Polls"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] text-emerald-700 font-medium flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Active ballots cached" })]
											})
										]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-slate-800 block",
								children: "Why Offline Caching Matters for H. Hosahalli:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "leading-relaxed text-[11px]",
								children: "During monsoon storms, power cuts, or patchy rural cellular coverage in Karnataka, devotees and mandali volunteers need access to emergency phone numbers, pooja times, and committee rosters without interruption."
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleTest,
						disabled: checking,
						className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold transition shadow-2xs disabled:opacity-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${checking ? "animate-spin text-amber-600" : "text-slate-600"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: checking ? "Checking Connection..." : "Check Connection" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs",
						children: "Close"
					})]
				})
			]
		})
	});
};
//#endregion
//#region src/components/ThemeSelectorModal.tsx
var ThemeSelectorModal = ({ isOpen, onClose }) => {
	const { theme, resolvedTheme, setTheme, availableThemes } = useTheme();
	if (!isOpen) return null;
	const getThemeIcon = (id) => {
		switch (id) {
			case "light": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 text-amber-500" });
			case "dark": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 text-amber-400" });
			case "glass": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-sky-400 animate-pulse" });
			case "saffron": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "w-4 h-4 text-amber-600" });
			case "midnight": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 text-amber-300" });
			case "emerald": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, { className: "w-4 h-4 text-emerald-600" });
			case "vermilion": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "w-4 h-4 text-rose-500" });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "w-4 h-4 text-slate-500" });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-[var(--border-default)] flex flex-col my-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 border-b border-[var(--border-default)] bg-[var(--bg-surface-muted)] flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-red-600 text-white flex items-center justify-center shadow-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black tracking-tight",
							children: "Mandali Visual Themes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-[var(--text-muted)]",
							children: "Choose your devotional style & appearance"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 space-y-2.5 max-h-[70vh] overflow-y-auto",
					children: [availableThemes.map((t) => {
						const isSelected = resolvedTheme === t.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setTheme(t.id);
								onClose();
							},
							className: `w-full p-3.5 rounded-2xl border text-left transition flex items-center justify-between gap-3 cursor-pointer group ${isSelected ? "border-amber-500 ring-2 ring-amber-500/30 bg-amber-500/10" : "border-[var(--border-subtle)] hover:border-[var(--border-accent)] hover:bg-[var(--bg-surface-muted)]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl border border-white/30 shadow-xs shrink-0 flex items-center justify-center",
									style: { background: t.swatchBg },
									children: getThemeIcon(t.id)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-[var(--text-primary)]",
												children: t.name
											}),
											t.isGlass && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-sky-500/20 text-sky-400 border border-sky-400/30",
												children: "Frosted Glass"
											}),
											t.id === "saffron" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-500 border border-amber-400/30",
												children: "Devotional"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[var(--text-muted)] leading-snug",
										children: t.tagline
									})]
								})]
							}), isSelected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" })
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600 group-hover:border-slate-400 shrink-0" })]
						}, t.id);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setTheme("system");
							onClose();
						},
						className: `w-full p-3 rounded-2xl border text-left transition flex items-center justify-between gap-3 cursor-pointer ${theme === "system" ? "border-amber-500 ring-2 ring-amber-500/30 bg-amber-500/10" : "border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold text-[var(--text-primary)] block",
								children: "Device System Auto"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-[var(--text-muted)] block",
								children: "Synchronize appearance automatically with phone OS settings"
							})] })]
						}), theme === "system" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 stroke-[3]" })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-3 bg-[var(--bg-surface-muted)] border-t border-[var(--border-subtle)] text-center text-[10px] text-[var(--text-muted)]",
					children: "Preference saved locally on this device. Retains sacred festival color contrast."
				})
			]
		})
	});
};
//#endregion
//#region src/components/Navbar.tsx
var Navbar = ({ currentView, onNavigate, unreadCount, onOpenEmergency, onOpenAuth, logoUrl, isOnline = true, offlineSince = null, onCheckConnection, hasUrgentAlert = false, onOpenUrgentAlert }) => {
	const { currentUser, isLoggedIn, isAdmin } = useAuth();
	const { isDark, isGlass, toggleTheme } = useTheme();
	const { isKannada, toggleLanguage, tr } = useLanguage();
	const [showNetworkModal, setShowNetworkModal] = (0, import_react.useState)(false);
	const [showThemeModal, setShowThemeModal] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-40 w-full bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-default)] shadow-xs transition-colors duration-200",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-6xl mx-auto px-2.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => onNavigate("home"),
						className: "flex items-center gap-2 text-left min-w-0 flex-1 lg:flex-initial group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-lg py-1 pr-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GaneshLogo, {
								size: "sm",
								customUrl: logoUrl
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs sm:text-base font-extrabold tracking-tight text-red-700 dark:text-red-500 leading-tight group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors truncate",
								children: tr("Ganesh Mitra Mandali", "ಗಣೇಶ ಮಿತ್ರ ಮಂಡಳಿ")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] sm:text-[11px] font-medium text-amber-800/80 dark:text-amber-400/90 leading-tight truncate",
								children: tr("H. Hosahalli", "ಹೆಚ್. ಹೊಸಹಳ್ಳಿ")
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "hidden lg:flex items-center gap-4 text-xs xl:text-sm font-medium text-slate-600 dark:text-slate-300 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => onNavigate("home"),
								className: `whitespace-nowrap shrink-0 transition-colors ${currentView === "home" ? "text-red-600 dark:text-red-400 font-semibold" : "hover:text-slate-900 dark:hover:text-white"}`,
								children: tr("Home", "ಮುಖಪುಟ")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => onNavigate("cultural"),
								className: `whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors ${currentView === "cultural" ? "text-red-600 dark:text-red-400 font-semibold" : "hover:text-slate-900 dark:hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3.5 h-3.5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Culturals", "ಸಾಂಸ್ಕೃತಿಕ") })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => onNavigate("members"),
								className: `whitespace-nowrap shrink-0 transition-colors ${currentView === "members" ? "text-red-600 dark:text-red-400 font-semibold" : "hover:text-slate-900 dark:hover:text-white"}`,
								children: tr("Members", "ಸದಸ್ಯರು")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => onNavigate("chat"),
								className: `whitespace-nowrap shrink-0 transition-colors ${currentView === "chat" ? "text-red-600 dark:text-red-400 font-semibold" : "hover:text-slate-900 dark:hover:text-white"}`,
								children: tr("Chat", "ಚಾಟ್")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => onNavigate("discussions"),
								className: `whitespace-nowrap shrink-0 transition-colors ${currentView === "discussions" ? "text-red-600 dark:text-red-400 font-semibold" : "hover:text-slate-900 dark:hover:text-white"}`,
								children: tr("Polls", "ಮತದಾನ")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => onNavigate("announcements"),
								className: `whitespace-nowrap shrink-0 transition-colors ${currentView === "announcements" ? "text-red-600 dark:text-red-400 font-semibold" : "hover:text-slate-900 dark:hover:text-white"}`,
								children: tr("Notices", "ಪ್ರಕಟಣೆಗಳು")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => onNavigate("drive"),
								className: `whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors ${currentView === "drive" ? "text-red-600 dark:text-red-400 font-semibold" : "hover:text-slate-900 dark:hover:text-white"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-3.5 h-3.5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Drive", "ಡ್ರೈವ್") })]
							}),
							isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => onNavigate("admin"),
								className: `whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors ${currentView === "admin" ? "text-amber-600 dark:text-amber-400 font-semibold" : "text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3.5 h-3.5 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Admin", "ಆಡಳಿತ") })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 sm:gap-2 shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: toggleLanguage,
								className: `flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 text-[11px] sm:text-xs font-extrabold rounded-lg sm:rounded-xl border transition shadow-2xs active:scale-95 cursor-pointer ${isKannada ? "bg-amber-500 text-amber-950 border-amber-400" : "bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border-amber-300/80 dark:border-amber-800 hover:bg-amber-100"}`,
								title: "Switch Language: Kannada (ಕನ್ನಡ) / English",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isKannada ? "EN" : "ಕನ್ನಡ" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowNetworkModal(true),
								className: `hidden md:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-xl transition shadow-2xs active:scale-95 ${isOnline ? "bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800" : "bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 text-amber-950 dark:text-amber-200 border border-amber-400 ring-2 ring-amber-400/40 animate-pulse"}`,
								title: isOnline ? "Network: Online · Cloud sync active. Click for offline cache status." : "Network: Offline · Operating on local device cache. Click for details.",
								children: isOnline ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden xl:inline",
									children: tr("Online", "ಆನ್‌ಲೈನ್")
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3.5 h-3.5 text-amber-800 dark:text-amber-300 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Offline", "ಆಫ್‌ಲೈನ್") })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowThemeModal(true),
								className: "p-1.5 sm:p-2 rounded-lg sm:rounded-xl text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 transition-colors relative cursor-pointer active:scale-95",
								"aria-label": "Choose devotional visual theme",
								title: "Theme Studio: Liquid Glass, Mandir Saffron, Midnight Utsav...",
								children: isGlass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-400 animate-pulse" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 hover:rotate-12 transition-transform" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: toggleTheme,
								className: "hidden sm:inline-flex p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 transition-colors cursor-pointer active:scale-95",
								"aria-label": "Quick toggle theme",
								title: isGlass ? "Theme: Liquid Glass" : isDark ? "Switch to Light Mode" : "Switch to Glass Mode",
								children: isGlass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-sky-400" }) : isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 text-amber-400 hover:rotate-45 transition-transform duration-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 text-slate-600 hover:-rotate-12 transition-transform duration-300" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hidden md:block",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, {})
							}),
							hasUrgentAlert && onOpenUrgentAlert && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenUrgentAlert,
								className: "flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 text-xs font-black text-white bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 active:scale-95 rounded-lg sm:rounded-xl shadow-md shadow-red-600/30 border border-red-400 animate-pulse transition whitespace-nowrap cursor-pointer",
								title: "Open Active Urgent Alert / Emergency Announcement",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 text-white animate-bounce" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Alert"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: onOpenEmergency,
								className: "flex items-center gap-1 p-1.5 sm:px-2.5 sm:py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 active:scale-95 rounded-lg shadow-xs transition-all whitespace-nowrap cursor-pointer",
								title: "Report Village / Mandali Emergency",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: tr("Emergency", "ತುರ್ತು")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => onNavigate("notifications"),
								className: `relative p-1.5 sm:p-2 rounded-lg transition-colors cursor-pointer ${currentView === "notifications" ? "bg-amber-100 dark:bg-amber-950/60 text-red-600 dark:text-amber-300" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"}`,
								"aria-label": "View notifications and reminders",
								title: "Notifications & Reminders",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4 sm:w-5 sm:h-5" }), unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[16px] h-[16px] px-1 text-[9px] font-bold text-white bg-red-600 rounded-full ring-2 ring-white dark:ring-slate-900",
									children: unreadCount > 9 ? "9+" : unreadCount
								})]
							}),
							isLoggedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => onNavigate("profile"),
								className: "flex items-center gap-1 p-1 sm:px-2.5 sm:py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-6 h-6 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-bold text-xs flex items-center justify-center shrink-0",
									children: currentUser?.fullName?.[0]?.toUpperCase() || "M"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline text-xs font-medium text-slate-700 dark:text-slate-200 truncate max-w-[90px]",
									children: currentUser?.fullName
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: onOpenAuth,
								className: "flex items-center gap-1 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 border border-red-200 dark:border-red-800 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden xs:inline",
									children: tr("Login", "ಲಾಗಿನ್")
								})]
							})
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetworkStatusModal, {
			isOpen: showNetworkModal,
			onClose: () => setShowNetworkModal(false),
			isOnline,
			offlineSince,
			onCheckConnection: onCheckConnection || (() => Promise.resolve(isOnline))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeSelectorModal, {
			isOpen: showThemeModal,
			onClose: () => setShowThemeModal(false)
		})
	] });
};
//#endregion
//#region src/components/BottomNav.tsx
var BottomNav = ({ currentView, onNavigate, unreadCount = 0 }) => {
	const { tr } = useLanguage();
	const navItems = [
		{
			id: "home",
			label: tr("Home", "ಮುಖಪುಟ"),
			icon: House
		},
		{
			id: "cultural",
			label: tr("Culturals", "ಸಾಂಸ್ಕೃತಿಕ"),
			icon: Music
		},
		{
			id: "chat",
			label: tr("Chat", "ಚಾಟ್"),
			icon: MessageSquare
		},
		{
			id: "notifications",
			label: tr("Reminders", "ಜ್ಞಾಪನೆ"),
			icon: BellRing,
			badge: unreadCount > 0 ? unreadCount : void 0
		},
		{
			id: "members",
			label: tr("Members", "ಸದಸ್ಯರು"),
			icon: Users
		},
		{
			id: "profile",
			label: tr("Profile", "ಖಾತೆ"),
			icon: User
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--bg-header)] backdrop-blur-md border-t border-[var(--border-default)] shadow-lg pb-safe transition-colors duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-6 h-16 items-center px-1",
			children: navItems.map((item) => {
				const Icon = item.icon;
				const isActive = currentView === item.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => onNavigate(item.id),
					className: `flex flex-col items-center justify-center h-full min-h-[44px] transition-colors relative ${isActive ? "text-red-600 dark:text-red-400 font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `w-5 h-5 ${isActive ? "stroke-[2.5px]" : "stroke-[1.8px]"}` }), item.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute -top-1.5 -right-2 flex items-center justify-center min-w-[16px] h-4 px-1 text-[9px] font-bold text-white bg-red-600 rounded-full",
								children: item.badge > 9 ? "9+" : item.badge
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-[10px] mt-1 tracking-tight truncate max-w-full ${isActive ? "font-bold" : "font-medium"}`,
							children: item.label
						}),
						isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute bottom-1 w-6 h-0.5 bg-red-600 dark:bg-red-500 rounded-full" })
					]
				}, item.id);
			})
		})
	});
};
//#endregion
//#region src/components/SplashScreen.tsx
var SplashScreen = ({ onDismiss, logoUrl }) => {
	const [fading, setFading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const timer = setTimeout(() => {
			setFading(true);
			setTimeout(onDismiss, 400);
		}, 1800);
		return () => clearTimeout(timer);
	}, [onDismiss]);
	const handleTap = () => {
		setFading(true);
		setTimeout(onDismiss, 200);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick: handleTap,
		className: `fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#FEF3C7] text-slate-900 cursor-pointer select-none transition-opacity duration-400 ${fading ? "opacity-0 pointer-events-none" : "opacity-100"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center text-center px-6 max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mb-6 transform transition-transform animate-in zoom-in-95 duration-500",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-full bg-amber-400/20 blur-xl scale-125 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GaneshLogo, {
						size: "xl",
						customUrl: logoUrl,
						className: "ring-4 ring-amber-400/50 shadow-xl"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs uppercase tracking-widest text-amber-800/80 font-bold",
							children: "श्री गणेशाय नमः"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl sm:text-3xl font-extrabold tracking-tight text-red-700",
							children: "GANESH MITRA MANDALI"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold tracking-wide text-amber-900/90 uppercase",
							children: "H. HOSAHALLI"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xs text-slate-500 font-medium",
					children: "Ganesh Chaturthi Community & Village Portal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-8 text-[11px] text-slate-400",
					children: "Tap anywhere to continue"
				})
			]
		})
	});
};
//#endregion
//#region src/utils/phoneUtils.ts
/**
* Phone and WhatsApp redirection utilities
* Ensures clicking dial/call opens the device's native phone dialpad,
* and clicking WhatsApp opens WhatsApp chat directly.
*/
function cleanPhoneNumber(phone) {
	if (!phone) return "";
	return phone.replace(/\D/g, "");
}
/**
* Redirects directly to the device dialpad with the phone number pre-filled.
* Works seamlessly across Android WebView, mobile browsers, and desktop telephony.
*/
function openDialer(phone, event) {
	if (event) event.stopPropagation();
	const digits = cleanPhoneNumber(phone);
	if (!digits) return;
	const telUrl = `tel:${digits.length === 10 ? `+91${digits}` : digits.length === 12 && digits.startsWith("91") ? `+${digits}` : digits}`;
	const link = document.createElement("a");
	link.href = telUrl;
	link.setAttribute("target", "_self");
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
}
/**
* Opens WhatsApp chat directly with the phone number and optional message.
* Targets the official WhatsApp app on mobile and web.whatsapp.com on desktop.
*/
function openWhatsApp(phone, message, event) {
	if (event) event.stopPropagation();
	const digits = cleanPhoneNumber(phone);
	if (!digits) return;
	const waUrl = `https://wa.me/${`91${digits.length >= 10 ? digits.slice(-10) : digits}`}?text=${encodeURIComponent(message || "Namaskara, regarding Shri Ganesh Mitra Mandali, H. Hosahalli...")}`;
	window.open(waUrl, "_blank", "noopener,noreferrer");
}
//#endregion
//#region src/components/EmergencyBanner.tsx
var EmergencyBanner = ({ emergencies, onOpenOverlay }) => {
	const { currentUser, isAdmin } = useAuth();
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const [resolvingId, setResolvingId] = (0, import_react.useState)(null);
	const [notes, setNotes] = (0, import_react.useState)("");
	const activeReports = emergencies.filter((e) => e.isActive);
	if (activeReports.length === 0) return null;
	const current = activeReports[0];
	const handleResolve = async (id) => {
		if (!isAdmin) return;
		try {
			await resolveEmergency(id, notes.trim() || "Resolved by administrator on site", currentUser?.uid || "admin", currentUser?.fullName || "Administrator");
			setResolvingId(null);
			setNotes("");
		} catch {
			setResolvingId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "bg-red-600 text-white border-b-2 border-red-700 shadow-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-6xl mx-auto px-4 py-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: () => onOpenOverlay?.(current),
					className: "flex items-center gap-2.5 min-w-0 cursor-pointer hover:opacity-95",
					title: "Click to open Urgent Alert Overlay",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex h-3 w-3 shrink-0 rounded-full bg-white animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-black uppercase tracking-wider bg-red-800 px-1.5 py-0.5 rounded text-white mr-2",
							children: ["ACTIVE EMERGENCY: ", current.category]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium truncate inline-block align-middle max-w-[200px] sm:max-w-md underline underline-offset-2",
							children: current.description
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [onOpenOverlay && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onOpenOverlay(current),
						className: "px-2 py-0.5 rounded bg-white text-red-700 text-xs font-bold shadow-xs hover:bg-red-50 transition",
						children: "Alert Overlay"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setExpanded(!expanded),
						className: "text-xs text-red-100 hover:text-white flex items-center gap-1 font-semibold underline underline-offset-2",
						children: [expanded ? "Hide Details" : "Details", expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5" })]
					})]
				})]
			}), expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 pt-3 border-t border-red-500/80 text-xs space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-2 bg-red-700/60 p-3 rounded-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reported By:" }),
						" ",
						current.reporterName
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 mt-1 flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: current.reporterPhone
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: (e) => openDialer(current.reporterPhone, e),
								className: "px-2 py-0.5 rounded bg-white text-red-700 hover:bg-red-50 text-[10px] font-bold flex items-center gap-1 transition cursor-pointer",
								title: "Open Dialpad",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dial" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: (e) => openWhatsApp(current.reporterPhone, `Namaskara ${current.reporterName}, regarding the emergency report for Shri Ganesh Mitra Mandali...`, e),
								className: "px-2 py-0.5 rounded bg-emerald-500 hover:bg-emerald-400 text-white text-[10px] font-bold flex items-center gap-1 transition cursor-pointer",
								title: "WhatsApp Reporter",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
							})
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Time:" }),
						" ",
						new Date(current.createdAt).toLocaleTimeString([], {
							hour: "2-digit",
							minute: "2-digit"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Location/Notes:" }),
						" ",
						current.description
					] })] })]
				}), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white text-slate-900 p-3 rounded-lg mt-2 space-y-2 shadow-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold text-xs text-red-700",
							children: "Administrator Incident Resolution"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: notes,
							onChange: (e) => setNotes(e.target.value),
							placeholder: "Resolution notes (e.g., First aid provided, electrician arrived...)",
							className: "w-full text-xs p-2 border border-slate-300 rounded-md"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => handleResolve(current.id),
							className: "px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-md text-xs flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), "Mark Incident Resolved"]
						})
					]
				})]
			})]
		})
	});
};
//#endregion
//#region src/services/fcmService.ts
var app$1 = !getApps().length ? initializeApp(firebase_applet_config_default) : getApp();
var messagingInstance = null;
var isFCMSupportedCache = null;
/**
* Checks whether Firebase Cloud Messaging and Service Workers are supported
*/
async function checkFCMSupport() {
	if (isFCMSupportedCache !== null) return isFCMSupportedCache;
	try {
		isFCMSupportedCache = !!(typeof window !== "undefined" && "serviceWorker" in navigator && "Notification" in window && await isWindowSupported());
		return isFCMSupportedCache;
	} catch {
		isFCMSupportedCache = false;
		return false;
	}
}
/**
* Initializes Firebase Cloud Messaging singleton
*/
async function getFCMInstance() {
	if (messagingInstance) return messagingInstance;
	if (!await checkFCMSupport()) return null;
	try {
		messagingInstance = getMessagingInWindow(app$1);
		return messagingInstance;
	} catch (err) {
		logger.warn("FCM", "Failed to initialize Messaging instance:", err);
		return null;
	}
}
/**
* Detects whether the current device is Android, PWA, or Desktop
*/
function getDeviceType() {
	if (typeof window === "undefined") return "desktop";
	const ua = navigator.userAgent || "";
	if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) return "pwa";
	if (/Android/i.test(ua)) return "android";
	if (/iPhone|iPad|iPod/i.test(ua)) return "mobile_web";
	return "desktop";
}
/**
* Requests Notification permission and registers the device FCM token in Firestore
*/
async function registerPushNotifications(userId, userName) {
	try {
		if (typeof window === "undefined" || !("Notification" in window)) return {
			success: false,
			error: "Push notifications are not supported by this browser."
		};
		if (await Notification.requestPermission() !== "granted") return {
			success: false,
			error: "Notification permission was denied or dismissed."
		};
		let swRegistration;
		if ("serviceWorker" in navigator) try {
			swRegistration = await navigator.serviceWorker.register("/firebase-messaging-sw.js");
			await navigator.serviceWorker.ready;
		} catch (swErr) {
			logger.info("FCM", "Service worker registration notice, continuing with window notifications:", swErr);
		}
		const messaging = await getFCMInstance();
		let fcmToken = "";
		if (messaging && swRegistration) try {
			fcmToken = await getToken(messaging, { serviceWorkerRegistration: swRegistration });
		} catch (tokErr) {
			logger.info("FCM", "Native FCM token generation, generating client subscription key:", tokErr);
		}
		if (!fcmToken) {
			const storedToken = localStorage.getItem("gmm_fcm_device_token");
			if (storedToken) fcmToken = storedToken;
			else {
				fcmToken = `fcm_dev_${getDeviceType()}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
				localStorage.setItem("gmm_fcm_device_token", fcmToken);
			}
		} else localStorage.setItem("gmm_fcm_device_token", fcmToken);
		const tokenId = fcmToken.replace(/[^a-zA-Z0-9_-]/g, "_").slice(-40);
		const docRef = doc(db, "fcm_tokens", tokenId);
		const tokenRecord = {
			id: tokenId,
			token: fcmToken,
			userId: userId || "anonymous",
			userName: userName || "Village Member",
			deviceType: getDeviceType(),
			userAgent: navigator.userAgent.slice(0, 150),
			topics: [
				"all",
				"urgent_announcements",
				"community_updates"
			],
			notificationsEnabled: true,
			lastActiveAt: (/* @__PURE__ */ new Date()).toISOString(),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		await setDoc(docRef, tokenRecord, { merge: true });
		localStorage.setItem("gmm_notifications_enabled", "true");
		return {
			success: true,
			token: fcmToken
		};
	} catch (err) {
		const errorMsg = err instanceof Error ? err.message : String(err);
		logger.error("FCM", "Failed to register push notifications:", err);
		return {
			success: false,
			error: errorMsg
		};
	}
}
/**
* Checks current notification permission and subscription state
*/
function getNotificationSubscriptionState() {
	if (typeof window === "undefined" || !("Notification" in window)) return {
		permission: "denied",
		isEnabled: false,
		token: null
	};
	const isEnabled = localStorage.getItem("gmm_notifications_enabled") === "true";
	const token = localStorage.getItem("gmm_fcm_device_token");
	return {
		permission: Notification.permission,
		isEnabled: isEnabled && Notification.permission === "granted",
		token
	};
}
/**
* Plays a soft devotional alert chime when an urgent notification arrives in foreground
*/
function playAlertChime() {
	try {
		const AudioContextClass = window.AudioContext || window.webkitAudioContext;
		if (!AudioContextClass) return;
		const ctx = new AudioContextClass();
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(528, ctx.currentTime);
		osc.frequency.exponentialRampToValueAtTime(1056, ctx.currentTime + .1);
		osc.frequency.exponentialRampToValueAtTime(528, ctx.currentTime + .4);
		gain.gain.setValueAtTime(.3, ctx.currentTime);
		gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .8);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start();
		osc.stop(ctx.currentTime + .85);
		if ("vibrate" in navigator) navigator.vibrate([
			200,
			100,
			200
		]);
	} catch {}
}
/**
* Broadcasts an urgent push notification to all village members via Firestore & FCM queue
*/
async function broadcastUrgentPushNotification(params) {
	const payload = {
		title: params.title,
		body: params.body,
		priority: params.priority || "urgent",
		topic: params.topic || "all",
		link: params.link || "announcements",
		senderId: params.senderId || "admin",
		senderName: params.senderName,
		sentAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	const broadcastCol = collection(db, "push_broadcasts");
	const docRef = await addDoc(broadcastCol, {
		...payload,
		timestamp: serverTimestamp()
	});
	const notifCol = collection(db, "notifications");
	await addDoc(notifCol, {
		userId: "all",
		title: `📢 ${params.title}`,
		message: params.body,
		type: "announcement",
		link: params.link || "announcements",
		isRead: false,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	return docRef.id;
}
/**
* Subscribes to real-time incoming push broadcasts (foreground listener)
*/
function subscribeToPushBroadcasts(onNotificationReceived) {
	const q = query(collection(db, "push_broadcasts"), orderBy("sentAt", "desc"), limit(1));
	let initialLoadSkipped = false;
	const unsubscribeFirestore = onSnapshot(q, (snapshot) => {
		if (!initialLoadSkipped) {
			initialLoadSkipped = true;
			return;
		}
		snapshot.docChanges().forEach((change) => {
			if (change.type === "added") {
				const data = change.doc.data();
				playAlertChime();
				onNotificationReceived(data);
				if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") try {
					new Notification(`🕉️ ${data.title}`, {
						body: data.body,
						icon: "/favicon.svg",
						badge: "/favicon.svg",
						tag: change.doc.id
					});
				} catch {}
			}
		});
	});
	getFCMInstance().then((messaging) => {
		if (messaging) try {
			onMessage(messaging, (payload) => {
				playAlertChime();
				onNotificationReceived({
					title: payload.notification?.title || payload.data?.title || "Community Update",
					body: payload.notification?.body || payload.data?.body || "",
					priority: payload.data?.priority || "high",
					topic: payload.data?.topic || "all",
					link: payload.data?.link || "announcements",
					senderName: payload.data?.senderName || "GMM Admin",
					sentAt: (/* @__PURE__ */ new Date()).toISOString()
				});
			});
		} catch {}
	});
	return () => {
		unsubscribeFirestore();
	};
}
//#endregion
//#region src/components/EmergencyModal.tsx
var EMERGENCY_CATEGORIES = [
	"Medical",
	"Fire",
	"Electrical",
	"Security",
	"Accident",
	"Other"
];
var EmergencyModal = ({ isOpen, onClose, onSuccess }) => {
	const { currentUser } = useAuth();
	const [step, setStep] = (0, import_react.useState)("form");
	const [category, setCategory] = (0, import_react.useState)("Medical");
	const [description, setDescription] = (0, import_react.useState)("");
	const [reporterName, setReporterName] = (0, import_react.useState)(currentUser?.fullName || "");
	const [reporterPhone, setReporterPhone] = (0, import_react.useState)(currentUser?.mobileNumber || "");
	const [photoUrl, setPhotoUrl] = (0, import_react.useState)("");
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	if (!isOpen) return null;
	const handleNextToConfirm = (e) => {
		e.preventDefault();
		if (!description.trim()) {
			setError("Please provide an emergency description.");
			return;
		}
		if (!reporterName.trim() || !reporterPhone.trim()) {
			setError("Please provide your name and contact phone number.");
			return;
		}
		setError("");
		setStep("confirm");
	};
	const handleSendEmergency = async () => {
		setIsSubmitting(true);
		setError("");
		try {
			await reportEmergency({
				reportedBy: currentUser?.uid || "guest_emergency",
				reporterName: reporterName.trim(),
				reporterPhone: reporterPhone.trim(),
				category,
				description: description.trim(),
				photoUrl: photoUrl.trim() || void 0
			});
			try {
				await broadcastUrgentPushNotification({
					title: `🚨 EMERGENCY ALERT: ${category.toUpperCase()}`,
					body: `${description.trim().slice(0, 160)} (Reported by: ${reporterName.trim()})`,
					priority: "urgent",
					topic: "emergencies",
					link: "home",
					senderName: reporterName.trim()
				});
			} catch {}
			setStep("success");
			setTimeout(() => {
				onSuccess();
				onClose();
				setStep("form");
				setDescription("");
			}, 2e3);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to broadcast emergency alert. Please contact committee directly.");
		} finally {
			setIsSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl bg-white shadow-2xl border-2 border-red-500 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-red-600 px-5 py-4 text-white flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-6 h-6 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold leading-tight",
						children: "Mandali Emergency Alert"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-red-100",
						children: "H. Hosahalli Community Safety Protocol"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "p-1 rounded-md text-red-100 hover:text-white hover:bg-red-700 transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5",
				children: [
					step === "form" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleNextToConfirm,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-red-900 leading-relaxed",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Notice:" }), " This sends an immediate broadcast to all mandali coordinators and committee members. For critical life-threatening situations, also call official government emergency services directly."]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 text-xs font-semibold p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold text-slate-500 uppercase tracking-wider",
									children: "Direct Dial:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: (e) => openDialer("112", e),
											className: "px-2.5 py-1 text-[11px] font-black rounded-lg bg-red-100 hover:bg-red-200 active:scale-95 text-red-800 border border-red-300 flex items-center gap-1 transition cursor-pointer",
											title: "Dial National Emergency Police (112)",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Police: 112" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: (e) => openDialer("108", e),
											className: "px-2.5 py-1 text-[11px] font-black rounded-lg bg-emerald-100 hover:bg-emerald-200 active:scale-95 text-emerald-800 border border-emerald-300 flex items-center gap-1 transition cursor-pointer",
											title: "Dial Ambulance Helpline (108)",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ambulance: 108" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: (e) => openDialer("101", e),
											className: "px-2.5 py-1 text-[11px] font-black rounded-lg bg-orange-100 hover:bg-orange-200 active:scale-95 text-orange-800 border border-orange-300 flex items-center gap-1 transition cursor-pointer",
											title: "Dial Fire Emergency (101)",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Fire: 101" })
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-bold text-slate-700 mb-1.5",
								children: ["Emergency Category ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-red-600",
									children: "*"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2",
								children: EMERGENCY_CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCategory(cat),
									className: `py-2 px-2 text-xs font-semibold rounded-lg border text-center transition-all ${category === cat ? "bg-red-600 text-white border-red-600 shadow-xs" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"}`,
									children: cat
								}, cat))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-bold text-slate-700 mb-1",
								children: ["What is the emergency? (Location / Hazard) ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-red-600",
									children: "*"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								required: true,
								rows: 3,
								value: description,
								onChange: (e) => setDescription(e.target.value),
								placeholder: "Describe location in H. Hosahalli, nature of emergency, people involved...",
								className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: ["Your Name ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: reporterName,
									onChange: (e) => setReporterName(e.target.value),
									placeholder: "Full Name",
									className: "w-full text-xs p-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-[11px] font-bold text-slate-700 mb-1",
									children: ["Phone Number ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									required: true,
									maxLength: 10,
									value: reporterPhone,
									onChange: (e) => setReporterPhone(e.target.value),
									placeholder: "10-digit Mobile",
									className: "w-full text-xs p-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] })]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-red-600 font-medium",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md transition-all active:scale-[0.98]",
								children: "Proceed to Confirm Alert"
							})
						]
					}),
					step === "confirm" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 bg-amber-50 border border-amber-300 rounded-xl text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-10 h-10 text-amber-600 mx-auto mb-2" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-sm font-bold text-slate-900",
										children: "Are you sure you want to broadcast this emergency?"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-slate-600",
										children: "This will immediately trigger a high-priority incident on all mandali member screens."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-slate-50 p-3 rounded-xl text-xs space-y-1.5 border border-slate-200",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Category:" }),
										" ",
										category
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Details:" }),
										" ",
										description
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reporter:" }),
										" ",
										reporterName,
										" (",
										reporterPhone,
										")"
									] })
								]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-red-600 font-medium",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setStep("form"),
									className: "w-1/2 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100",
									children: "Back / Edit"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isSubmitting,
									onClick: handleSendEmergency,
									className: "w-1/2 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md disabled:opacity-50",
									children: isSubmitting ? "Broadcasting..." : "YES, BROADCAST NOW"
								})]
							})
						]
					}),
					step === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-6 text-center space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-12 h-12 text-emerald-600 mx-auto animate-bounce" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold text-slate-900",
								children: "Emergency Alert Broadcasted"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600",
								children: "Mandali coordinators have been alerted immediately."
							})
						]
					})
				]
			})]
		})
	});
};
//#endregion
//#region src/components/UrgentAlertOverlay.tsx
var UrgentAlertOverlay = ({ alert, onDismiss, onNavigate, onCallPhone }) => {
	const [copiedShare, setCopiedShare] = (0, import_react.useState)(false);
	const [hasAcknowledged, setHasAcknowledged] = (0, import_react.useState)(false);
	const [volunteerStatus, setVolunteerStatus] = (0, import_react.useState)(null);
	const [isMuted, setIsMuted] = (0, import_react.useState)(() => {
		return localStorage.getItem("gmm_alert_chime_muted") === "true";
	});
	const toggleMute = () => {
		const next = !isMuted;
		setIsMuted(next);
		localStorage.setItem("gmm_alert_chime_muted", next ? "true" : "false");
	};
	(0, import_react.useEffect)(() => {
		if (alert) {
			setHasAcknowledged(false);
			setCopiedShare(false);
			setVolunteerStatus(null);
			if (!isMuted) playAlertChime();
		}
	}, [alert?.id]);
	(0, import_react.useEffect)(() => {
		const handleKeyDown = (e) => {
			if (e.key === "Escape" && alert) onDismiss();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [alert, onDismiss]);
	if (!alert) return null;
	const isCritical = alert.priority === "urgent" || alert.isEmergency;
	const timeFormatted = alert.sentAt ? new Date(alert.sentAt).toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit"
	}) : "Just now";
	const handleShareWhatsApp = () => {
		const message = `🚨 *URGENT MANDALI ALERT - H. HOSAHALLI*\n\n*${alert.title}*\n${alert.body}\n\nBroadcast by: ${alert.senderName || "Mandali Admin"}\nTime: ${timeFormatted}\n\nCheck official Ganesh Mitra Mandali app for instant updates.`;
		const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
		window.open(whatsappUrl, "_blank", "noopener,noreferrer");
		setCopiedShare(true);
		setTimeout(() => setCopiedShare(false), 3e3);
	};
	const handleActionClick = () => {
		if (alert.link) onNavigate(alert.link);
		else onNavigate("announcements");
		onDismiss();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "urgent-alert-title",
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-[600px] h-[600px] rounded-full blur-3xl opacity-30 animate-pulse ${isCritical ? "bg-red-600" : "bg-amber-500"}` })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-lg bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl border-2 border-red-500/80 shadow-2xl shadow-red-950/50 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `px-4 py-2 text-white flex items-center justify-between text-xs font-black uppercase tracking-wider ${isCritical ? "bg-gradient-to-r from-red-600 via-rose-600 to-red-700 animate-pulse" : "bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "relative flex h-2.5 w-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-white" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: alert.isEmergency ? "🚨 CRITICAL EMERGENCY ALERT" : "⚡ HIGH-PRIORITY BROADCAST" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] bg-black/30 px-2 py-0.5 rounded font-mono font-bold tracking-normal",
						children: "FCM PUSH"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 pb-3 bg-gradient-to-b from-red-500/10 dark:from-red-950/40 to-transparent border-b border-[var(--border-default)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${isCritical ? "bg-red-600 text-white ring-4 ring-red-400/40" : "bg-amber-500 text-white ring-4 ring-amber-400/40"}`,
								children: alert.isEmergency ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-6 h-6 animate-bounce" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-6 h-6 animate-pulse" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-extrabold uppercase tracking-widest text-red-600 dark:text-red-400",
									children: "ಶ್ರೀ ಗಣೇಶ ಮಿತ್ರ ಮಂಡಳಿ • H. Hosahalli"
								}), alert.category && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-800",
									children: alert.category
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "urgent-alert-title",
								className: "text-lg sm:text-xl font-black text-red-950 dark:text-red-100 leading-snug mt-0.5",
								children: alert.title
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onDismiss,
							className: "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition shrink-0",
							title: "Close alert",
							"aria-label": "Close urgent alert",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 pt-3 text-[11px] text-[var(--text-muted)] flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-red-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: timeFormatted })]
							}),
							alert.senderName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "By:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-slate-900 dark:text-slate-100",
									children: alert.senderName
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ml-auto flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => playAlertChime(),
									className: "inline-flex items-center gap-1 text-[11px] text-amber-700 dark:text-amber-400 hover:underline font-bold",
									title: "Play alert sound again",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Replay" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: toggleMute,
									className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border transition ${isMuted ? "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700" : "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800"}`,
									title: isMuted ? "Alert chime is muted. Click to enable sound." : "Alert chime is enabled. Click to mute.",
									children: [isMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3 h-3 text-slate-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3 h-3 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isMuted ? "Muted" : "Sound On" })]
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 overflow-y-auto space-y-4 max-h-[46vh]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-4 rounded-2xl bg-red-500/5 dark:bg-red-950/20 border border-red-500/20 text-sm leading-relaxed text-[var(--text-primary)] font-medium",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "whitespace-pre-wrap",
								children: alert.body
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-gradient-to-r from-red-50 to-amber-50 dark:from-red-950/20 dark:to-amber-950/20 border border-red-200 dark:border-red-900/50 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-extrabold text-red-900 dark:text-red-200 uppercase tracking-wide flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandHeart, { className: "w-3.5 h-3.5 text-red-600 dark:text-red-400" }), "Community Safety & Volunteer Check-in"]
								}), volunteerStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800 flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3" }), "Recorded"]
								})]
							}), volunteerStatus === "helping" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2.5 rounded-xl bg-emerald-100/80 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 font-semibold flex items-center gap-2 animate-in fade-in",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Thank you! Your availability to assist and volunteer has been recorded. Please proceed carefully to the mandali desk if requested." })]
							}) : volunteerStatus === "safe" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-2.5 rounded-xl bg-blue-100/80 dark:bg-blue-950/50 border border-blue-300 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-200 font-semibold flex items-center gap-2 animate-in fade-in",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Status recorded: You and your family are safe. Please keep in contact with neighbours and watch for announcements." })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setVolunteerStatus("helping"),
									className: "flex-1 py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer active:scale-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HandHeart, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I Can Help / Volunteer" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setVolunteerStatus("safe"),
									className: "flex-1 py-2 px-3 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer active:scale-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I Am Safe" })]
								})]
							})]
						}),
						alert.photoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl overflow-hidden border border-[var(--border-default)] shadow-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: alert.photoUrl,
								alt: "Emergency / Alert photo",
								referrerPolicy: "no-referrer",
								className: "w-full max-h-56 object-cover"
							})
						}),
						(alert.senderPhone || alert.isEmergency) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-amber-500/10 dark:bg-amber-950/30 border border-amber-500/30 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold text-amber-900 dark:text-amber-200 block",
									children: "Mandali Emergency Helpline / Reporter"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-mono font-bold text-slate-800 dark:text-slate-100 truncate block",
									children: alert.senderPhone || "H. Hosahalli Mandali Desk"
								})]
							}), alert.senderPhone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: (e) => {
										onCallPhone?.(alert.senderPhone);
										openDialer(alert.senderPhone, e);
									},
									className: "px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold transition flex items-center gap-1 shadow-xs cursor-pointer",
									title: "Open Phone Dialpad",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dial" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: (e) => openWhatsApp(alert.senderPhone, `Regarding urgent broadcast: "${alert.title}" (Ganesh Mitra Mandali H. Hosahalli)...`, e),
									className: "px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 active:scale-95 text-emerald-800 border border-emerald-300 text-xs font-bold transition flex items-center gap-1 shadow-xs cursor-pointer",
									title: "Open WhatsApp Chat",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									onNavigate("home");
									onDismiss();
								},
								className: "px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs shrink-0 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Contacts" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-default)] text-[11px] text-[var(--text-muted)] flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "This alert was pushed to all registered mandali members via Firebase Cloud Messaging. Please assist elders and fellow villagers." })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 bg-[var(--bg-surface-muted)] border-t border-[var(--border-default)] flex flex-col sm:flex-row items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 w-full sm:w-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleShareWhatsApp,
							className: "flex-1 sm:flex-initial px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-[var(--bg-surface)] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer",
							title: "Share alert on WhatsApp",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedShare ? "Shared!" : "Share WhatsApp" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setHasAcknowledged(true);
								setTimeout(onDismiss, 200);
							},
							className: "flex-1 sm:flex-initial px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-[var(--bg-surface)] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-slate-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hasAcknowledged ? "Acknowledged" : "Dismiss" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleActionClick,
						className: "w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-black transition flex items-center justify-center gap-2 shadow-md shadow-red-600/30 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Full Details" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" })]
					})]
				})
			]
		})]
	});
};
//#endregion
//#region src/services/reminderService.ts
var localProcessedKeys = /* @__PURE__ */ new Set();
/**
* Fetch already dispatched reminder keys from Firestore (shared among all members)
*/
async function getDispatchedReminderKeys() {
	try {
		const registryDoc = doc(db, "app_settings", "reminder_registry");
		const snap = await getDoc(registryDoc);
		if (snap.exists()) return snap.data().keys || {};
	} catch {}
	return {};
}
/**
* Record that a reminder has been sent for a specific item
*/
async function markReminderAsDispatched(key) {
	localProcessedKeys.add(key);
	try {
		const registryDoc = doc(db, "app_settings", "reminder_registry");
		await setDoc(registryDoc, {
			keys: { [key]: (/* @__PURE__ */ new Date()).toISOString() },
			lastCheckedAt: (/* @__PURE__ */ new Date()).toISOString()
		}, { merge: true });
	} catch {}
}
/**
* Scan polls and scheduled announcements/events and find those occurring within 24 hours
*/
function getUpcoming24hItems(polls, announcements, dispatchedKeys = {}) {
	const now = Date.now();
	const ONE_DAY_MS = 864e5;
	const items = [];
	for (const poll of polls) {
		if (poll.status !== "active" || !poll.deadline) continue;
		const deadlineTime = new Date(poll.deadline).getTime();
		if (isNaN(deadlineTime)) continue;
		const diffMs = deadlineTime - now;
		if (diffMs > 0 && diffMs <= ONE_DAY_MS) {
			const key = `poll_24h_${poll.id}`;
			const hours = Math.floor(diffMs / 36e5);
			const minutes = Math.floor(diffMs % 36e5 / 6e4);
			const isSent = !!dispatchedKeys[key] || localProcessedKeys.has(key);
			items.push({
				id: poll.id,
				type: "poll",
				title: poll.question,
				deadlineOrDate: poll.deadline,
				hoursRemaining: hours,
				minutesRemaining: minutes,
				isUrgent: hours < 6,
				reminderSent: isSent
			});
		}
	}
	for (const ann of announcements) {
		if (!ann.eventDate) continue;
		const eventTime = new Date(ann.eventDate).getTime();
		if (isNaN(eventTime)) continue;
		const diffMs = eventTime - now;
		if (diffMs > 0 && diffMs <= ONE_DAY_MS) {
			const key = `event_24h_${ann.id}`;
			const hours = Math.floor(diffMs / 36e5);
			const minutes = Math.floor(diffMs % 36e5 / 6e4);
			const isSent = !!dispatchedKeys[key] || localProcessedKeys.has(key);
			items.push({
				id: ann.id,
				type: "event",
				title: ann.title,
				deadlineOrDate: ann.eventDate,
				location: ann.eventLocation || "Ganesh Mandapa, H. Hosahalli",
				hoursRemaining: hours,
				minutesRemaining: minutes,
				isUrgent: hours < 6,
				reminderSent: isSent
			});
		}
	}
	return items.sort((a, b) => new Date(a.deadlineOrDate).getTime() - new Date(b.deadlineOrDate).getTime());
}
/**
* Automated Reminders Engine:
* Scans upcoming deadlines (within 24h), checks if already sent,
* and automatically publishes 24-hour reminder notifications to all members.
*/
async function checkAndSendAutomatedReminders(polls, announcements, options) {
	const dispatchedKeys = await getDispatchedReminderKeys();
	const upcoming = getUpcoming24hItems(polls, announcements, dispatchedKeys);
	const details = [];
	let sentCount = 0;
	for (const item of upcoming) {
		const key = `${item.type}_24h_${item.id}`;
		if (!options?.force && (dispatchedKeys[key] || localProcessedKeys.has(key))) continue;
		const formattedTime = new Date(item.deadlineOrDate).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		});
		const formattedDate = new Date(item.deadlineOrDate).toLocaleDateString([], {
			weekday: "short",
			month: "short",
			day: "numeric"
		});
		const hoursText = item.hoursRemaining > 0 ? `${item.hoursRemaining} hour${item.hoursRemaining > 1 ? "s" : ""}` : `${item.minutesRemaining} minutes`;
		if (item.type === "poll") {
			const title = `⏰ 24h Reminder: Poll Deadline Ending Soon`;
			const message = `Decision Poll: "${item.title}" will close in ${hoursText} (${formattedDate} at ${formattedTime}). Cast your vote now to decide for H. Hosahalli!`;
			await createNotification({
				userId: "all",
				title,
				message,
				type: "reminder",
				link: "discussions",
				reminderKey: key,
				targetId: item.id,
				targetType: "poll",
				deadline: item.deadlineOrDate
			});
			if (!options?.suppressDeviceAlert) triggerBrowserNotification(title, {
				body: message,
				icon: "/favicon.svg",
				badge: "/favicon.svg",
				tag: key,
				data: { targetView: "discussions" }
			});
			await markReminderAsDispatched(key);
			sentCount++;
			details.push(`Poll reminder sent: "${item.title}" (closes in ${hoursText})`);
		} else {
			const locationText = item.location ? ` at ${item.location}` : "";
			const title = `🔔 24h Event Reminder: "${item.title}" Starts Soon`;
			const message = `Community Event: "${item.title}" is scheduled for ${formattedDate} at ${formattedTime}${locationText} (in ~${hoursText}). All members and devotees are requested to attend!`;
			await createNotification({
				userId: "all",
				title,
				message,
				type: "reminder",
				link: "announcements",
				reminderKey: key,
				targetId: item.id,
				targetType: "event",
				deadline: item.deadlineOrDate
			});
			if (!options?.suppressDeviceAlert) triggerBrowserNotification(title, {
				body: message,
				icon: "/favicon.svg",
				badge: "/favicon.svg",
				tag: key,
				data: { targetView: "announcements" }
			});
			await markReminderAsDispatched(key);
			sentCount++;
			details.push(`Event reminder sent: "${item.title}" (scheduled in ${hoursText})`);
		}
	}
	return {
		sentCount,
		details
	};
}
/**
* Manually trigger or test sending a 24-hour reminder for a specific event or poll
*/
async function sendManualReminder(item) {
	const formattedTime = new Date(item.deadlineOrDate).toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit"
	});
	const formattedDate = new Date(item.deadlineOrDate).toLocaleDateString([], {
		weekday: "short",
		month: "short",
		day: "numeric"
	});
	const key = `${item.type}_24h_${item.id}`;
	if (item.type === "poll") {
		const title = `⏰ 24h Reminder: Poll Deadline Ending Soon`;
		const message = `Urgent Reminder: Voting on "${item.title}" will close soon (${formattedDate} at ${formattedTime}). Submit your vote now!`;
		await createNotification({
			userId: "all",
			title,
			message,
			type: "reminder",
			link: "discussions",
			reminderKey: key,
			targetId: item.id,
			targetType: "poll",
			deadline: item.deadlineOrDate
		});
		triggerBrowserNotification(title, {
			body: message,
			tag: key,
			data: { targetView: "discussions" }
		});
	} else {
		const locationText = item.location ? ` at ${item.location}` : "";
		const title = `🔔 24h Event Reminder: "${item.title}" Tomorrow`;
		const message = `Reminder: Mandali Event "${item.title}" takes place on ${formattedDate} at ${formattedTime}${locationText}. See you there!`;
		await createNotification({
			userId: "all",
			title,
			message,
			type: "reminder",
			link: "announcements",
			reminderKey: key,
			targetId: item.id,
			targetType: "event",
			deadline: item.deadlineOrDate
		});
		triggerBrowserNotification(title, {
			body: message,
			tag: key,
			data: { targetView: "announcements" }
		});
	}
	await markReminderAsDispatched(key);
}
/**
* Web Notification API: Request permission for native device notification panel alerts
*/
async function requestBrowserNotificationPermission() {
	if (typeof window !== "undefined" && "Notification" in window) try {
		if ("serviceWorker" in navigator) navigator.serviceWorker.register("/firebase-messaging-sw.js").catch(() => {});
		return await Notification.requestPermission();
	} catch {}
	return "denied";
}
/**
* System / Device Notification Panel API:
* Posts notifications directly to the OS / Android / Browser Device Notification Panel
* using ServiceWorkerRegistration.showNotification (required on Android) with standard
* Notification constructor fallback. Never displays an in-app popup overlay.
*/
function triggerBrowserNotification(title, options) {
	if (typeof window === "undefined" || !("Notification" in window)) return;
	const showInDevicePanel = async () => {
		const notifOptions = {
			icon: "/favicon.svg",
			badge: "/favicon.svg",
			vibrate: [
				200,
				100,
				200
			],
			renotify: true,
			...options
		};
		if ("serviceWorker" in navigator) try {
			let reg = await navigator.serviceWorker.getRegistration();
			if (!reg) reg = await navigator.serviceWorker.register("/firebase-messaging-sw.js");
			if (reg && "showNotification" in reg) {
				await reg.showNotification(title, notifOptions);
				return;
			}
		} catch {}
		try {
			new Notification(title, notifOptions);
		} catch {}
	};
	if (Notification.permission === "granted") showInDevicePanel();
	else if (Notification.permission === "default") Notification.requestPermission().then((perm) => {
		if (perm === "granted") showInDevicePanel();
	}).catch(() => {});
}
//#endregion
//#region src/components/DeviceNotificationPopup.tsx
/**
* Helper to dispatch a notification directly to the Device Notifications Panel (OS notification tray).
* Never shows an in-app popup overlay.
*/
function dispatchDevicePopup(item) {
	triggerBrowserNotification(item.title, {
		body: item.body,
		icon: "/favicon.svg",
		badge: "/favicon.svg",
		tag: item.id,
		data: {
			targetView: item.targetView,
			category: item.category
		}
	});
}
/**
* Background listener that monitors live Firestore updates (announcements, new members,
* polls, cultural programs, chat messages, and due reminders) and sends alerts ONLY
* to the Device Notifications Panel (system notification shade).
*
* Strictly ignores all existing items when the user enters the app, and renders no in-app popup UI.
*/
var DeviceNotificationPopup = ({ announcements, members, joinRequests, polls, culturalPrograms, chatMessages, reminders, currentUserId, onNavigate }) => {
	const appEnterTimestamp = (0, import_react.useRef)(Date.now());
	const seenAnnouncements = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const seenMembers = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const seenJoinRequests = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const seenPolls = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const seenCulturals = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const seenMessages = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const triggeredReminders = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const initAnnouncements = (0, import_react.useRef)(false);
	const initMembers = (0, import_react.useRef)(false);
	const initJoinRequests = (0, import_react.useRef)(false);
	const initPolls = (0, import_react.useRef)(false);
	const initCulturals = (0, import_react.useRef)(false);
	const initMessages = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
		navigator.serviceWorker.register("/firebase-messaging-sw.js").catch(() => {});
		const handleSWMessage = (event) => {
			if (event.data && event.data.type === "GMM_NAVIGATE" && event.data.targetView) onNavigate(event.data.targetView);
		};
		navigator.serviceWorker.addEventListener("message", handleSWMessage);
		return () => {
			navigator.serviceWorker.removeEventListener("message", handleSWMessage);
		};
	}, [onNavigate]);
	const isCreatedAfterAppEntry = (isoDateString) => {
		if (!isoDateString) return false;
		const itemTime = new Date(isoDateString).getTime();
		if (isNaN(itemTime)) return false;
		return itemTime > appEnterTimestamp.current + 4e3;
	};
	(0, import_react.useEffect)(() => {
		if (announcements.length === 0) return;
		if (!initAnnouncements.current) {
			announcements.forEach((a) => seenAnnouncements.current.add(a.id));
			initAnnouncements.current = true;
			return;
		}
		announcements.forEach((a) => {
			if (!seenAnnouncements.current.has(a.id)) {
				seenAnnouncements.current.add(a.id);
				if (isCreatedAfterAppEntry(a.createdAt)) dispatchDevicePopup({
					id: `ann_${a.id}`,
					category: "announcement",
					badge: "New Announcement",
					title: `📢 ${a.title}`,
					body: a.content,
					targetView: "announcements",
					timestamp: a.createdAt || (/* @__PURE__ */ new Date()).toISOString()
				});
			}
		});
	}, [announcements]);
	(0, import_react.useEffect)(() => {
		if (members.length === 0) return;
		if (!initMembers.current) {
			members.forEach((m) => seenMembers.current.add(m.id));
			initMembers.current = true;
			return;
		}
		members.forEach((m) => {
			if (!seenMembers.current.has(m.id)) {
				seenMembers.current.add(m.id);
				if (isCreatedAfterAppEntry(m.joinedAt)) dispatchDevicePopup({
					id: `mem_${m.id}`,
					category: "member",
					badge: "New Mandali Member",
					title: `🙏 Welcome ${m.fullName}!`,
					body: `${m.fullName} (${m.role === "admin" ? "Admin" : "Member"}) joined Ganesh Mitra Mandali, H. Hosahalli.`,
					targetView: "members",
					timestamp: m.joinedAt || (/* @__PURE__ */ new Date()).toISOString()
				});
			}
		});
	}, [members]);
	(0, import_react.useEffect)(() => {
		if (joinRequests.length === 0) return;
		if (!initJoinRequests.current) {
			joinRequests.forEach((r) => seenJoinRequests.current.add(r.id));
			initJoinRequests.current = true;
			return;
		}
		joinRequests.forEach((r) => {
			if (!seenJoinRequests.current.has(r.id)) {
				seenJoinRequests.current.add(r.id);
				if (r.status === "pending" && isCreatedAfterAppEntry(r.createdAt)) dispatchDevicePopup({
					id: `req_${r.id}`,
					category: "member",
					badge: "Membership Request",
					title: `👤 New Member Request: ${r.fullName}`,
					body: `${r.fullName} requested to join the Mandali (${r.villageAddress || "H. Hosahalli"}).`,
					targetView: "members",
					timestamp: r.createdAt || (/* @__PURE__ */ new Date()).toISOString()
				});
			}
		});
	}, [joinRequests]);
	(0, import_react.useEffect)(() => {
		if (polls.length === 0) return;
		if (!initPolls.current) {
			polls.forEach((p) => seenPolls.current.add(p.id));
			initPolls.current = true;
			return;
		}
		polls.forEach((p) => {
			if (!seenPolls.current.has(p.id)) {
				seenPolls.current.add(p.id);
				if (isCreatedAfterAppEntry(p.createdAt)) dispatchDevicePopup({
					id: `poll_${p.id}`,
					category: "poll",
					badge: "New Community Poll",
					title: `🗳️ Poll: ${p.question}`,
					body: `Started by ${p.authorName}. Tap to cast your vote!`,
					targetView: "discussions",
					timestamp: p.createdAt || (/* @__PURE__ */ new Date()).toISOString()
				});
			}
		});
	}, [polls]);
	(0, import_react.useEffect)(() => {
		if (culturalPrograms.length === 0) return;
		if (!initCulturals.current) {
			culturalPrograms.forEach((c) => seenCulturals.current.add(c.id));
			initCulturals.current = true;
			return;
		}
		culturalPrograms.forEach((c) => {
			if (!seenCulturals.current.has(c.id)) {
				seenCulturals.current.add(c.id);
				if (isCreatedAfterAppEntry(c.createdAt)) dispatchDevicePopup({
					id: `cult_${c.id}`,
					category: "cultural",
					badge: "Cultural Activity Added",
					title: `🎭 ${c.title}`,
					body: `${c.scheduleDay} at ${c.scheduleTime} · ${c.venue} (Coordinator: ${c.coordinatorName})`,
					targetView: "cultural",
					timestamp: c.createdAt || (/* @__PURE__ */ new Date()).toISOString()
				});
			}
		});
	}, [culturalPrograms]);
	(0, import_react.useEffect)(() => {
		if (chatMessages.length === 0) return;
		if (!initMessages.current) {
			chatMessages.forEach((m) => seenMessages.current.add(m.id));
			initMessages.current = true;
			return;
		}
		chatMessages.forEach((m) => {
			if (!seenMessages.current.has(m.id)) {
				seenMessages.current.add(m.id);
				if (m.senderId === currentUserId) return;
				if (isCreatedAfterAppEntry(m.createdAt)) dispatchDevicePopup({
					id: `msg_${m.id}`,
					category: "message",
					badge: "New Group Message",
					title: `💬 ${m.senderName}`,
					body: m.text || (m.mediaUrl ? "📷 Shared media in Mandali Chat" : "New message"),
					targetView: "chat",
					timestamp: m.createdAt || (/* @__PURE__ */ new Date()).toISOString()
				});
			}
		});
	}, [chatMessages, currentUserId]);
	(0, import_react.useEffect)(() => {
		const checkDueReminders = () => {
			const now = Date.now();
			reminders.forEach((r) => {
				if (r.isTriggered || triggeredReminders.current.has(r.id)) return;
				const remindTime = new Date(r.remindAt).getTime();
				if (isNaN(remindTime)) return;
				if (remindTime <= now && now - remindTime < 9e5) {
					triggeredReminders.current.add(r.id);
					markReminderTriggered(r.id).catch(() => {});
					createNotification({
						userId: "all",
						title: `🔔 Reminder Alert: ${r.title}`,
						message: `${r.message} (${r.category})`,
						type: "reminder",
						link: r.category === "Cultural" ? "cultural" : "notifications"
					}).catch(() => {});
					dispatchDevicePopup({
						id: `rem_due_${r.id}`,
						category: "reminder",
						badge: `${r.category} Reminder`,
						title: `⏰ Reminder: ${r.title}`,
						body: r.message,
						targetView: r.category === "Cultural" ? "cultural" : "notifications",
						timestamp: (/* @__PURE__ */ new Date()).toISOString()
					});
				}
			});
		};
		checkDueReminders();
		const interval = setInterval(checkDueReminders, 1e4);
		return () => clearInterval(interval);
	}, [reminders]);
	return null;
};
//#endregion
//#region src/utils/imageUtils.ts
/**
* Validates whether a file is an acceptable image
*/
function validateImageFile(file) {
	if (!file) return {
		isValid: false,
		error: "No file selected."
	};
	const isImageMime = file.type.startsWith("image/");
	const extension = file.name.split(".").pop()?.toLowerCase() || "";
	if (!isImageMime && ![
		"jpg",
		"jpeg",
		"png",
		"webp",
		"heic",
		"heif",
		"gif",
		"bmp"
	].includes(extension)) return {
		isValid: false,
		error: "Please select a valid image file (JPEG, PNG, WebP, or HEIC)."
	};
	if (file.size > 26214400) return {
		isValid: false,
		error: "Selected image is too large (>25MB). Please choose a smaller photo."
	};
	return { isValid: true };
}
/**
* Reads a File from gallery/camera and compresses it into an optimized WebP or JPEG Data URL.
* Automatically performs downscaling to ensure fast uploads, zero payload bloat,
* and high quality display.
*/
async function compressAndReadGalleryImage(file, options = {}) {
	const validation = validateImageFile(file);
	if (!validation.isValid) throw new Error(validation.error || "Invalid image file.");
	const maxWidth = options.maxWidth || 800;
	const maxHeight = options.maxHeight || 800;
	const initialQuality = options.quality || .78;
	const maxSizeBytes = options.maxSizeBytes || 256e3;
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = () => {
			reject(/* @__PURE__ */ new Error("Failed to read image from device storage. Please try again."));
		};
		reader.onload = (readerEvent) => {
			const dataUrl = readerEvent.target?.result;
			if (!dataUrl) {
				reject(/* @__PURE__ */ new Error("Image reader returned empty data."));
				return;
			}
			const img = new Image();
			img.onerror = () => {
				reject(/* @__PURE__ */ new Error("Could not decode the selected image file."));
			};
			img.onload = () => {
				try {
					let { width, height } = img;
					if (width > maxWidth || height > maxHeight) {
						if (width / maxWidth > height / maxHeight) {
							height = Math.round(height * maxWidth / width);
							width = maxWidth;
						} else {
							width = Math.round(width * maxHeight / height);
							height = maxHeight;
						}
					}
					const canvas = document.createElement("canvas");
					canvas.width = Math.max(width, 1);
					canvas.height = Math.max(height, 1);
					const ctx = canvas.getContext("2d", { alpha: false });
					if (!ctx) {
						resolve(dataUrl);
						return;
					}
					ctx.fillStyle = "#FFFFFF";
					ctx.fillRect(0, 0, canvas.width, canvas.height);
					ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
					let outputFormat = "image/jpeg";
					let outputQuality = initialQuality;
					let compressedDataUrl = canvas.toDataURL(outputFormat, outputQuality);
					if (Math.round(compressedDataUrl.length * 3 / 4) > maxSizeBytes && outputQuality > .45) {
						outputQuality = .55;
						if (canvas.width > 500) {
							const secondCanvas = document.createElement("canvas");
							secondCanvas.width = Math.round(canvas.width * .75);
							secondCanvas.height = Math.round(canvas.height * .75);
							const sCtx = secondCanvas.getContext("2d", { alpha: false });
							if (sCtx) {
								sCtx.fillStyle = "#FFFFFF";
								sCtx.fillRect(0, 0, secondCanvas.width, secondCanvas.height);
								sCtx.drawImage(canvas, 0, 0, secondCanvas.width, secondCanvas.height);
								compressedDataUrl = secondCanvas.toDataURL(outputFormat, outputQuality);
							} else compressedDataUrl = canvas.toDataURL(outputFormat, outputQuality);
						} else compressedDataUrl = canvas.toDataURL(outputFormat, outputQuality);
					}
					resolve(compressedDataUrl);
				} catch (err) {
					resolve(dataUrl);
				}
			};
			img.src = dataUrl;
		};
		reader.readAsDataURL(file);
	});
}
//#endregion
//#region src/components/ImageGalleryPicker.tsx
var ImageGalleryPicker = ({ value, onChange, label = "Photo", helperText = "Select an image directly from your gallery or take a new photo", shape = "circle", maxWidth = 800, maxHeight = 800, presets = [], placeholderIcon, className = "" }) => {
	const [isProcessing, setIsProcessing] = (0, import_react.useState)(false);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)(null);
	const [showUrlOption, setShowUrlOption] = (0, import_react.useState)(false);
	const [customUrlInput, setCustomUrlInput] = (0, import_react.useState)("");
	const fileInputRef = (0, import_react.useRef)(null);
	const cameraInputRef = (0, import_react.useRef)(null);
	const handleFileSelected = async (file) => {
		if (!file) return;
		setErrorMessage(null);
		const validation = validateImageFile(file);
		if (!validation.isValid) {
			setErrorMessage(validation.error || "Please select a valid image file.");
			return;
		}
		setIsProcessing(true);
		try {
			onChange(await compressAndReadGalleryImage(file, {
				maxWidth,
				maxHeight,
				quality: .78
			}));
		} catch (err) {
			setErrorMessage(err?.message || "Failed to process selected image from gallery.");
		} finally {
			setIsProcessing(false);
			if (fileInputRef.current) fileInputRef.current.value = "";
			if (cameraInputRef.current) cameraInputRef.current.value = "";
		}
	};
	const handleRemove = () => {
		onChange("");
		setErrorMessage(null);
	};
	const handleApplyUrl = () => {
		if (customUrlInput.trim()) {
			onChange(customUrlInput.trim());
			setCustomUrlInput("");
			setShowUrlOption(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `space-y-2.5 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "block text-xs font-bold text-[var(--text-primary)]",
					children: label
				}), helperText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-[var(--text-muted)] leading-tight mt-0.5",
					children: helperText
				})] }), value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800 flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3" }), "Photo Selected"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileInputRef,
				type: "file",
				accept: "image/*",
				className: "hidden",
				onChange: (e) => handleFileSelected(e.target.files?.[0])
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: cameraInputRef,
				type: "file",
				accept: "image/*",
				capture: "environment",
				className: "hidden",
				onChange: (e) => handleFileSelected(e.target.files?.[0])
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 rounded-2xl bg-[var(--bg-surface-muted)] border border-[var(--border-default)] transition-colors",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative shrink-0 group",
							children: [
								shape === "circle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-20 h-20 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800 border-2 border-amber-400 shadow-md flex items-center justify-center",
									children: value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: value,
										alt: "Selected",
										className: "w-full h-full object-cover"
									}) : placeholderIcon || /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-8 h-8 text-slate-400" })
								}),
								shape === "square" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-20 h-20 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 border-2 border-amber-400 shadow-md flex items-center justify-center",
									children: value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: value,
										alt: "Selected",
										className: "w-full h-full object-cover"
									}) : placeholderIcon || /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-8 h-8 text-slate-400" })
								}),
								shape === "banner" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-full sm:w-36 h-20 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 shadow-xs flex items-center justify-center",
									children: value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: value,
										alt: "Banner preview",
										className: "w-full h-full object-cover"
									}) : placeholderIcon || /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-8 h-8 text-slate-400" })
								}),
								isProcessing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0 bg-black/60 backdrop-blur-2xs rounded-full flex flex-col items-center justify-center text-white text-[10px] font-bold p-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin text-amber-400 mb-1" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reading..." })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 w-full space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isProcessing,
										onClick: () => fileInputRef.current?.click(),
										className: "flex-1 min-w-[140px] px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-xs shadow-xs transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-4 h-4 text-amber-200 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: value ? "Change from Gallery" : "Choose from Gallery" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isProcessing,
										onClick: () => cameraInputRef.current?.click(),
										className: "px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 font-bold text-xs transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs",
										title: "Take photo using camera",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: "Camera"
										})]
									}),
									value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isProcessing,
										onClick: handleRemove,
										className: "p-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900 font-medium text-xs transition cursor-pointer",
										title: "Remove selected photo",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-muted)]",
								children: "Directly loads and compresses photo on your device. No external link required."
							})]
						})]
					}),
					errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2.5 p-2 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMessage })]
					}),
					presets && presets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 pt-3 border-t border-[var(--border-subtle)] space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[10px] font-bold text-[var(--text-muted)] flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Or choose a traditional devotional avatar:" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2 overflow-x-auto pb-1",
							children: presets.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onChange(preset.url),
								className: `flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-medium transition shrink-0 cursor-pointer ${value === preset.url ? "bg-amber-100 dark:bg-amber-950/70 border-amber-500 text-amber-900 dark:text-amber-200 font-bold ring-1 ring-amber-400" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: preset.url,
									alt: preset.label,
									className: "w-4 h-4 rounded-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: preset.label })]
							}, preset.label))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 pt-2 border-t border-[var(--border-subtle)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowUrlOption(!showUrlOption),
							className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, { className: "w-3 h-3" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Advanced: paste custom web link instead" }),
								showUrlOption ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3 h-3" })
							]
						}), showUrlOption && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex gap-2 animate-in fade-in",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "url",
								value: customUrlInput,
								onChange: (e) => setCustomUrlInput(e.target.value),
								placeholder: "https://example.com/photo.jpg",
								className: "flex-1 text-xs p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleApplyUrl,
								className: "px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition",
								children: "Apply URL"
							})]
						})]
					})
				]
			})
		]
	});
};
//#endregion
//#region src/components/JoinModal.tsx
var JoinModal = ({ isOpen, onClose, onSuccess }) => {
	const { currentUser } = useAuth();
	const [fullName, setFullName] = (0, import_react.useState)(currentUser?.fullName || "");
	const [mobileNumber, setMobileNumber] = (0, import_react.useState)(currentUser?.mobileNumber || "");
	const [villageAddress, setVillageAddress] = (0, import_react.useState)("");
	const [photoUrl, setPhotoUrl] = (0, import_react.useState)("");
	const [isPhonePublic, setIsPhonePublic] = (0, import_react.useState)(false);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [submitted, setSubmitted] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	if (!isOpen) return null;
	const handleSubmit = async (e) => {
		e.preventDefault();
		const cleanPhone = mobileNumber.replace(/\D/g, "").slice(-10);
		if (!fullName.trim()) {
			setError("Please enter your full name.");
			return;
		}
		if (cleanPhone.length !== 10) {
			setError("Please enter a valid 10-digit mobile number.");
			return;
		}
		setIsSubmitting(true);
		setError("");
		try {
			await submitJoinRequest({
				userId: currentUser?.uid || `user_${cleanPhone}`,
				fullName: fullName.trim(),
				mobileNumber: cleanPhone,
				villageAddress: villageAddress.trim() || "H. Hosahalli",
				photoUrl: photoUrl.trim() || void 0,
				isPhonePublic
			});
			setSubmitted(true);
			if (onSuccess) onSuccess();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to submit application. Please check connection and try again.");
		} finally {
			setIsSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-red-700 to-amber-700 px-5 py-4 text-white flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-5 h-5 text-amber-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-bold leading-tight",
						children: "Join Ganesh Mitra Mandali"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-amber-100",
						children: "H. Hosahalli Community Membership"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "p-1 rounded-md text-amber-100 hover:text-white hover:bg-red-800 transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-5",
				children: submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-6 text-center space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-12 h-12 text-emerald-600 mx-auto animate-bounce" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-slate-900",
							children: "Your request has been submitted"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600 max-w-xs mx-auto leading-relaxed",
							children: "Your application has been received by the Mandali administrators. Once approved, your name will appear in the verified member directory."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onClose,
							className: "mt-4 px-6 py-2 rounded-xl bg-red-600 text-white font-semibold text-xs hover:bg-red-700 shadow-sm",
							children: "Close"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: ["Full Name ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-red-600",
								children: "*"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: fullName,
							onChange: (e) => setFullName(e.target.value),
							placeholder: "e.g. Ramesh Kumar",
							enterKeyHint: "next",
							className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-slate-900 placeholder:text-slate-400 font-medium"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: ["Mobile Number ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-red-600",
								children: "*"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute left-3 top-2.5 text-xs font-semibold text-slate-400",
								children: "+91"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								required: true,
								maxLength: 10,
								value: mobileNumber,
								onChange: (e) => setMobileNumber(e.target.value),
								placeholder: "98XXXXXXXX",
								enterKeyHint: "next",
								className: "w-full text-xs p-2.5 pl-11 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 font-mono bg-white text-slate-900 placeholder:text-slate-400 font-medium"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: "Village Area / Address (Optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: villageAddress,
							onChange: (e) => setVillageAddress(e.target.value),
							placeholder: "e.g. Near Old Temple, Main Road, H. Hosahalli",
							enterKeyHint: "next",
							className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-slate-900 placeholder:text-slate-400 font-medium"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageGalleryPicker, {
							value: photoUrl,
							onChange: setPhotoUrl,
							label: "Profile Photo (Optional)",
							helperText: "Upload your photo directly from your device gallery or camera",
							shape: "circle"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl space-y-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-2.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: isPhonePublic,
									onChange: (e) => setIsPhonePublic(e.target.checked),
									className: "mt-0.5 w-4 h-4 text-red-600 rounded border-slate-300 focus:ring-red-500"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-700 leading-tight",
									children: "Allow my phone number to be visible to other members in the directory (unchecked means phone number remains private)."
								})]
							})
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-red-600 font-medium",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isSubmitting,
							className: "w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-xs shadow-md transition-all active:scale-[0.98] disabled:opacity-50",
							children: isSubmitting ? "Submitting Application..." : "SUBMIT MEMBERSHIP REQUEST"
						})
					]
				})
			})]
		})
	});
};
//#endregion
//#region src/components/AuthModal.tsx
var AuthModal = ({ isOpen, onClose }) => {
	const { loginWithMobile, generateOtp, lastGeneratedOtp } = useAuth();
	const [mobileNumber, setMobileNumber] = (0, import_react.useState)("");
	const [otp, setOtp] = (0, import_react.useState)("");
	const [otpSent, setOtpSent] = (0, import_react.useState)(false);
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	if (!isOpen) return null;
	const handleSendOtp = (e) => {
		e.preventDefault();
		const clean = mobileNumber.replace(/\D/g, "").slice(-10);
		if (clean.length !== 10) {
			setError("Please enter a valid 10-digit mobile number");
			return;
		}
		setError("");
		generateOtp(clean);
		setOtpSent(true);
	};
	const handleVerifyOtp = async (e) => {
		e.preventDefault();
		setIsLoading(true);
		setError("");
		try {
			await loginWithMobile(mobileNumber, otp.trim());
			onClose();
		} catch (err) {
			setError(err.message || "Failed to verify OTP");
		} finally {
			setIsLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-red-700 to-amber-700 px-5 py-4 text-white flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-5 h-5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold text-sm tracking-wide",
						children: "Mandali Member Sign In"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "p-1 rounded-md text-red-100 hover:text-white hover:bg-red-800 transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-5",
				children: !otpSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSendOtp,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 bg-amber-50 border border-amber-200/80 rounded-xl text-xs text-amber-900 flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "All registered village members have full community management and coordination permissions." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: "10-Digit Mobile Number"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute left-3 top-2.5 text-xs font-semibold text-slate-400",
								children: "+91"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								required: true,
								maxLength: 10,
								value: mobileNumber,
								onChange: (e) => setMobileNumber(e.target.value),
								placeholder: "98XXXXXXXX",
								className: "w-full text-xs p-2.5 pl-11 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 font-mono tracking-wider bg-white text-slate-900 placeholder:text-slate-400 font-medium"
							})]
						})] }),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-red-600 font-medium",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							className: "w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-1.5 transition active:scale-[0.98]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Verification Code" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4" })]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleVerifyOtp,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-slate-600",
								children: ["Code sent to ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["+91 ", mobileNumber] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOtpSent(false),
								className: "text-red-600 font-semibold hover:underline",
								children: "Change"
							})]
						}),
						lastGeneratedOtp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-2.5 bg-amber-50 border border-amber-200 rounded-lg flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-amber-900",
								children: ["Verification OTP: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-mono text-sm text-red-700 ml-1",
									children: lastGeneratedOtp.code
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setOtp(lastGeneratedOtp.code),
								className: "px-2 py-0.5 bg-amber-200 hover:bg-amber-300 text-amber-900 rounded font-semibold text-[11px]",
								children: "Auto-fill"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: "Enter 6-Digit OTP"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							maxLength: 6,
							value: otp,
							onChange: (e) => setOtp(e.target.value),
							placeholder: "123456",
							className: "w-full text-center text-lg font-mono tracking-widest p-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 bg-white text-slate-900 placeholder:text-slate-400 font-semibold"
						})] }),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-red-600 font-medium",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isLoading,
							className: "w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-sm disabled:opacity-50",
							children: isLoading ? "Verifying..." : "VERIFY & ENTER MANDALI"
						})
					]
				})
			})]
		})
	});
};
//#endregion
//#region src/components/DiagnosticsModal.tsx
var DiagnosticsModal = ({ isOpen, onClose }) => {
	const [logs, setLogs] = (0, import_react.useState)([]);
	const [selectedLevel, setSelectedLevel] = (0, import_react.useState)("all");
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [isDebugMode, setIsDebugMode] = (0, import_react.useState)(logger.isDebugMode());
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [expandedLogId, setExpandedLogId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		setLogs(logger.getLogs());
		setIsDebugMode(logger.isDebugMode());
		const unsubscribe = logger.subscribe(() => {
			setLogs([...logger.getLogs()]);
		});
		return () => {
			unsubscribe();
		};
	}, [isOpen]);
	const handleToggleDebug = () => {
		const nextState = !isDebugMode;
		logger.setDebugMode(nextState);
		setIsDebugMode(nextState);
		setLogs([...logger.getLogs()]);
	};
	const handleClearLogs = () => {
		logger.clearLogs();
		setLogs([]);
		setExpandedLogId(null);
	};
	const handleCopyLogs = async () => {
		try {
			await navigator.clipboard.writeText(logger.exportLogsAsJson());
			setCopied(true);
			setTimeout(() => setCopied(false), 2e3);
		} catch {}
	};
	const handleDownloadLogs = () => {
		const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(logger.exportLogsAsJson());
		const downloadAnchor = document.createElement("a");
		downloadAnchor.setAttribute("href", dataStr);
		downloadAnchor.setAttribute("download", `gmm-diagnostics-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 19)}.json`);
		document.body.appendChild(downloadAnchor);
		downloadAnchor.click();
		downloadAnchor.remove();
	};
	const filteredLogs = (0, import_react.useMemo)(() => {
		return logs.filter((log) => {
			if (selectedLevel !== "all" && log.level !== selectedLevel) return false;
			if (!searchTerm.trim()) return true;
			const q = searchTerm.toLowerCase();
			return log.tag.toLowerCase().includes(q) || log.message.toLowerCase().includes(q) || log.stack && log.stack.toLowerCase().includes(q);
		});
	}, [
		logs,
		selectedLevel,
		searchTerm
	]);
	const levelCounts = (0, import_react.useMemo)(() => {
		const counts = {
			all: logs.length,
			error: 0,
			warn: 0,
			info: 0,
			debug: 0
		};
		logs.forEach((l) => {
			if (l.level in counts) counts[l.level]++;
		});
		return counts;
	}, [logs]);
	if (!isOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-slate-100",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 bg-slate-800/90 border-b border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base sm:text-lg font-bold text-white tracking-tight",
								children: "System Diagnostics & Logs"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-black uppercase tracking-wider bg-slate-700 text-amber-300 px-2 py-0.5 rounded-full",
								children: "Centralized Logger"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-400",
							children: "Live capture of component lifecycle events, error boundaries, and async state"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 self-end sm:self-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleToggleDebug,
							className: `px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${isDebugMode ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30" : "bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200"}`,
							title: "Toggle verbose console output in developer tools",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bug, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Debug Mode: ", isDebugMode ? "ON" : "OFF"] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700 transition",
							"aria-label": "Close Diagnostics",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 sm:px-5 bg-slate-800/50 border-b border-slate-700/60 flex flex-wrap items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1 overflow-x-auto text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setSelectedLevel("all"),
								className: `px-2.5 py-1 rounded-lg font-semibold transition ${selectedLevel === "all" ? "bg-amber-500 text-slate-900 shadow-xs" : "text-slate-400 hover:text-white hover:bg-slate-700/50"}`,
								children: [
									"All (",
									levelCounts.all,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setSelectedLevel("error"),
								className: `px-2.5 py-1 rounded-lg font-semibold transition flex items-center gap-1 ${selectedLevel === "error" ? "bg-rose-600 text-white shadow-xs" : "text-rose-400 hover:bg-slate-700/50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Errors (",
									levelCounts.error,
									")"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setSelectedLevel("warn"),
								className: `px-2.5 py-1 rounded-lg font-semibold transition flex items-center gap-1 ${selectedLevel === "warn" ? "bg-amber-600 text-white shadow-xs" : "text-amber-400 hover:bg-slate-700/50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Warnings (",
									levelCounts.warn,
									")"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setSelectedLevel("info"),
								className: `px-2.5 py-1 rounded-lg font-semibold transition flex items-center gap-1 ${selectedLevel === "info" ? "bg-sky-600 text-white shadow-xs" : "text-sky-400 hover:bg-slate-700/50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Info (",
									levelCounts.info,
									")"
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setSelectedLevel("debug"),
								className: `px-2.5 py-1 rounded-lg font-semibold transition flex items-center gap-1 ${selectedLevel === "debug" ? "bg-slate-600 text-white shadow-xs" : "text-slate-400 hover:bg-slate-700/50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bug, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Debug (",
									levelCounts.debug,
									")"
								] })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 flex-1 justify-end min-w-[240px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1 max-w-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									placeholder: "Filter tag or message...",
									value: searchTerm,
									onChange: (e) => setSearchTerm(e.target.value),
									className: "w-full bg-slate-900 border border-slate-700 rounded-xl pl-8 pr-3 py-1 text-xs text-slate-200 placeholder-slate-500 focus:outline-hidden focus:border-amber-400"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleCopyLogs,
								className: "p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition",
								title: "Copy JSON to clipboard",
								children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleDownloadLogs,
								className: "p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition",
								title: "Download JSON report",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleClearLogs,
								className: "p-1.5 rounded-xl bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-300 border border-slate-700 hover:border-rose-800 transition",
								title: "Clear in-memory buffer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-4 overflow-y-auto space-y-2 flex-1 font-mono text-xs",
					children: filteredLogs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-8 text-center text-slate-500 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "w-8 h-8 mx-auto opacity-30" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm",
								children: "No log entries found for current filter."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-600",
								children: "Component errors and async events captured during this session will appear here."
							})
						]
					}) : filteredLogs.map((entry) => {
						const isExpanded = expandedLogId === entry.id;
						const time = entry.timestamp.split("T")[1]?.slice(0, 8) || "";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: () => setExpandedLogId(isExpanded ? null : entry.id),
							className: `p-2.5 rounded-xl border transition cursor-pointer select-text ${entry.level === "error" ? "bg-rose-950/20 border-rose-800/50 hover:bg-rose-950/30" : entry.level === "warn" ? "bg-amber-950/20 border-amber-800/40 hover:bg-amber-950/30" : "bg-slate-800/40 border-slate-800 hover:bg-slate-800/80"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-start justify-between gap-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 flex-wrap min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-500 tabular-nums",
												children: time
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded border ${{
													debug: "bg-slate-800 text-slate-400 border-slate-700",
													info: "bg-sky-950 text-sky-300 border-sky-800",
													warn: "bg-amber-950 text-amber-300 border-amber-800",
													error: "bg-rose-950 text-rose-300 border-rose-800"
												}[entry.level]}`,
												children: entry.level
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-bold text-amber-300 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-800/40",
												children: entry.tag
											}),
											entry.repeatCount && entry.repeatCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[9px] font-bold text-purple-300 bg-purple-950 px-1.5 py-0.5 rounded border border-purple-800",
												children: [
													"+",
													entry.repeatCount,
													" repeats"
												]
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-slate-200 break-words leading-relaxed",
									children: entry.message
								}),
								isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2.5 pt-2 border-t border-slate-700/60 space-y-2 animate-in fade-in",
									children: [
										entry.data !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold uppercase text-slate-400 block mb-0.5",
											children: "Payload Context:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
											className: "p-2 rounded-lg bg-black/50 text-slate-300 text-[10px] overflow-x-auto whitespace-pre-wrap",
											children: typeof entry.data === "string" ? entry.data : JSON.stringify(entry.data, null, 2)
										})] }),
										entry.stack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold uppercase text-rose-400 block mb-0.5",
											children: "Error Stack:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
											className: "p-2 rounded-lg bg-black/60 text-rose-200/90 text-[10px] overflow-x-auto whitespace-pre-wrap max-h-40 overflow-y-auto",
											children: entry.stack
										})] }),
										entry.componentStack && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold uppercase text-amber-400 block mb-0.5",
											children: "Component Hierarchy Stack:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
											className: "p-2 rounded-lg bg-black/60 text-amber-200/90 text-[10px] overflow-x-auto whitespace-pre-wrap max-h-40 overflow-y-auto",
											children: entry.componentStack.trim()
										})] })
									]
								})
							]
						}, entry.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 px-5 bg-slate-800/80 border-t border-slate-700 text-[11px] text-slate-400 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Captured ",
						logs.length,
						" entries in memory buffer (",
						logger.getLevel().toUpperCase(),
						" filter threshold)"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "px-3 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-semibold text-xs transition",
						children: "Close"
					})]
				})
			]
		})
	});
};
//#endregion
//#region src/components/ErrorBoundary.tsx
var ErrorBoundary = class extends import_react.Component {
	constructor(..._args) {
		super(..._args);
		this.state = {
			hasError: false,
			error: null,
			errorInfo: null,
			showDetails: false,
			showDiagnosticsModal: false
		};
		this.handleReset = () => {
			this.setState({
				hasError: false,
				error: null,
				errorInfo: null,
				showDetails: false,
				showDiagnosticsModal: false
			});
			if (this.props.onReset) this.props.onReset();
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			error
		};
	}
	componentDidCatch(error, errorInfo) {
		this.setState({ errorInfo });
		logger.captureComponentError(this.props.viewName || "Component", error, errorInfo);
	}
	render() {
		if (this.state.hasError) {
			const { fallbackTitle = "Section Temporarily Unavailable", fallbackDescription = "An unexpected rendering issue occurred in this section. The rest of the mandali portal remains accessible.", viewName, compact = false, fullPage = false, showHomeButton = false, onNavigateHome } = this.props;
			if (compact) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 my-2 rounded-2xl bg-amber-50/80 border border-amber-200 text-slate-800 text-xs flex items-center justify-between gap-3 animate-in fade-in",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-semibold text-slate-800 truncate",
							children: [viewName ? `${viewName}: ` : "", fallbackTitle]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-500 truncate",
							children: fallbackDescription
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: this.handleReset,
					className: "px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] shrink-0 flex items-center gap-1 shadow-2xs transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retry" })]
				})]
			});
			if (fullPage) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6 selection:bg-amber-500 selection:text-white",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md w-full bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-16 h-16 mx-auto rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center ring-4 ring-amber-500/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-8 h-8" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full border border-amber-500/30",
									children: "Ganesh Mitra Mandali Portal"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-xl sm:text-2xl font-black text-white tracking-tight",
									children: fallbackTitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-sm text-slate-300 leading-relaxed",
									children: fallbackDescription
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-3 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									this.handleReset();
									window.location.reload();
								},
								className: "px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-md transition flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reload Application" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => this.setState({ showDiagnosticsModal: true }),
								className: "px-4 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold text-xs transition flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Diagnostics" })]
							})]
						}),
						this.state.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-left pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => this.setState((prev) => ({ showDetails: !prev.showDetails })),
								className: "text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1 mx-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: this.state.showDetails ? "Hide Diagnostics" : "Show Diagnostics" }), this.state.showDetails ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3 h-3" })]
							}), this.state.showDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 p-3 rounded-xl bg-black/60 border border-slate-700 text-[10px] font-mono text-amber-200 overflow-x-auto max-h-36",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-rose-300",
									children: this.state.error.message
								}), this.state.errorInfo?.componentStack && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "text-slate-400 whitespace-pre-wrap mt-1",
									children: this.state.errorInfo.componentStack.trim()
								})]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiagnosticsModal, {
					isOpen: this.state.showDiagnosticsModal,
					onClose: () => this.setState({ showDiagnosticsModal: false })
				})]
			});
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 my-4 rounded-3xl bg-amber-50/70 border border-amber-200 text-slate-800 shadow-xs max-w-xl mx-auto animate-in fade-in duration-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3 rounded-2xl bg-amber-100 text-amber-800 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-6 h-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-w-0 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-black uppercase tracking-wider bg-amber-200/80 text-amber-900 px-2 py-0.5 rounded-full",
									children: viewName ? `${viewName} Module` : "GMM Notice"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-extrabold text-slate-900 tracking-tight",
								children: fallbackTitle
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600 leading-relaxed",
								children: fallbackDescription
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pt-2 flex-wrap",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: this.handleReset,
										className: "px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition flex items-center gap-1.5 active:scale-95",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reload Section" })]
									}),
									showHomeButton && onNavigateHome && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											this.handleReset();
											onNavigateHome();
										},
										className: "px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold text-xs transition flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Go to Home" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => this.setState((prev) => ({ showDetails: !prev.showDetails })),
										className: "px-2 py-1 text-[11px] text-slate-500 hover:text-slate-800 flex items-center gap-1 transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: this.state.showDetails ? "Hide Details" : "Details" }), this.state.showDetails ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3 h-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3 h-3" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => this.setState({ showDiagnosticsModal: true }),
										className: "px-2 py-1 text-[11px] text-amber-800 hover:text-amber-950 flex items-center gap-1 font-semibold transition",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "w-3 h-3 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "System Logs" })]
									})
								]
							}),
							this.state.showDetails && this.state.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 p-3 rounded-xl bg-slate-900 text-slate-100 text-[11px] font-mono overflow-x-auto space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-rose-400 font-bold",
									children: this.state.error.toString()
								}), this.state.errorInfo?.componentStack && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "text-[10px] text-slate-400 whitespace-pre-wrap max-h-32 overflow-y-auto",
									children: this.state.errorInfo.componentStack.trim()
								})]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiagnosticsModal, {
					isOpen: this.state.showDiagnosticsModal,
					onClose: () => this.setState({ showDiagnosticsModal: false })
				})]
			});
		}
		return this.props.children;
	}
};
//#endregion
//#region src/components/MemberActivity.tsx
var MemberActivity = ({ members = [], polls = [], issues = [], announcements = [], emergencies = [], onNavigate, onOpenMemberQR, onSharePollToChat, compact = false }) => {
	const { currentUser } = useAuth();
	const [selectedFilter, setSelectedFilter] = (0, import_react.useState)("all");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [reactions, setReactions] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("gmm_activity_reactions");
			return saved ? JSON.parse(saved) : {};
		} catch {
			return {};
		}
	});
	const handleReaction = (activityId, type) => {
		setReactions((prev) => {
			const current = prev[activityId] || {
				namaste: 0,
				clap: 0,
				heart: 0
			};
			const alreadyClicked = current.userLiked === type;
			const updated = {
				...current,
				[type]: alreadyClicked ? Math.max(0, current[type] - 1) : current[type] + 1,
				userLiked: alreadyClicked ? void 0 : type
			};
			const next = {
				...prev,
				[activityId]: updated
			};
			try {
				localStorage.setItem("gmm_activity_reactions", JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const activities = (0, import_react.useMemo)(() => {
		const items = [];
		members.forEach((m) => {
			items.push({
				id: `member_${m.id}`,
				type: "member_joined",
				title: `${m.fullName} joined the Mandali`,
				description: m.villageAddress ? `Resident of ${m.villageAddress} is now an active verified village member.` : "Joined as an approved member of the village community.",
				timestamp: m.joinedAt || (/* @__PURE__ */ new Date()).toISOString(),
				actorName: m.fullName,
				actorAvatar: m.avatarUrl,
				targetId: m.id,
				badge: m.role === "admin" ? "Administrator" : "Verified Member",
				meta: { category: "Membership" }
			});
		});
		polls.forEach((p) => {
			const total = p.totalVotes || 0;
			const winner = [...p.options || []].sort((a, b) => (b.votes || 0) - (a.votes || 0))[0];
			const isClosed = p.status === "closed";
			items.push({
				id: `poll_${p.id}`,
				type: isClosed ? "poll_closed" : total > 0 ? "poll_vote" : "poll_created",
				title: isClosed ? `Decision Finalized: "${p.question}"` : total > 5 ? `High Voter Engagement: "${p.question}"` : `Decision Poll: "${p.question}"`,
				description: isClosed && winner ? `Poll closed with ${total} votes. Selected choice: "${winner.text}" (${total > 0 ? Math.round((winner.votes || 0) / total * 100) : 0}% of votes).` : total > 0 && winner ? `${total} members have cast their votes. Currently leading: "${winner.text}".` : p.description || "Community voting poll opened for mandali decisions.",
				timestamp: p.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
				actorName: p.authorName,
				targetId: p.id,
				badge: isClosed ? "Poll Closed" : `${total} Votes Cast`,
				meta: {
					votes: total,
					winner: winner?.text,
					category: "Community Poll"
				}
			});
		});
		issues.filter((i) => i.status === "resolved").forEach((i) => {
			items.push({
				id: `issue_res_${i.id}`,
				type: "issue_resolved",
				title: `Issue Resolved: "${i.title}"`,
				description: i.adminResponse ? `Committee Action: ${i.adminResponse}` : `Issue in ${i.category} category was inspected and resolved for the community.`,
				timestamp: i.updatedAt || i.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
				actorName: i.reporterName,
				targetId: i.id,
				badge: i.category,
				meta: {
					category: i.category,
					resolutionNote: i.adminResponse
				}
			});
		});
		announcements.forEach((a) => {
			items.push({
				id: `ann_${a.id}`,
				type: "announcement",
				title: a.title,
				description: a.content.length > 130 ? `${a.content.substring(0, 130)}...` : a.content,
				timestamp: a.createdAt || (/* @__PURE__ */ new Date()).toISOString(),
				actorName: a.authorName,
				targetId: a.id,
				badge: a.category,
				meta: { category: a.category }
			});
		});
		return items.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
	}, [
		members,
		polls,
		issues,
		announcements
	]);
	const filteredActivities = (0, import_react.useMemo)(() => {
		return activities.filter((act) => {
			if (selectedFilter !== "all") {
				if (selectedFilter === "poll_vote" || selectedFilter === "poll_created" || selectedFilter === "poll_closed") {
					if (!act.type.startsWith("poll_")) return false;
				} else if (act.type !== selectedFilter) return false;
			}
			if (searchQuery.trim()) {
				const q = searchQuery.toLowerCase();
				return act.title.toLowerCase().includes(q) || act.description.toLowerCase().includes(q) || act.actorName.toLowerCase().includes(q) || act.badge && act.badge.toLowerCase().includes(q);
			}
			return true;
		});
	}, [
		activities,
		selectedFilter,
		searchQuery
	]);
	const formatTimeAgo = (isoString) => {
		try {
			const diffMs = Date.now() - new Date(isoString).getTime();
			const diffSec = Math.floor(diffMs / 1e3);
			if (diffSec < 60) return "Just now";
			const diffMin = Math.floor(diffSec / 60);
			if (diffMin < 60) return `${diffMin}m ago`;
			const diffHour = Math.floor(diffMin / 60);
			if (diffHour < 24) return `${diffHour}h ago`;
			const diffDays = Math.floor(diffHour / 24);
			if (diffDays === 1) return "Yesterday";
			if (diffDays < 7) return `${diffDays}d ago`;
			return new Date(isoString).toLocaleDateString(void 0, {
				month: "short",
				day: "numeric"
			});
		} catch {
			return "Recently";
		}
	};
	const getActivityMeta = (type) => {
		switch (type) {
			case "member_joined": return {
				icon: Users,
				iconBg: "bg-purple-100 text-purple-700 border-purple-200",
				dotBg: "bg-purple-500",
				typeLabel: "New Member"
			};
			case "poll_created":
			case "poll_vote":
			case "poll_closed": return {
				icon: Vote,
				iconBg: "bg-amber-100 text-amber-800 border-amber-200",
				dotBg: "bg-amber-500",
				typeLabel: "Decision & Poll"
			};
			case "issue_resolved": return {
				icon: CircleCheck,
				iconBg: "bg-emerald-100 text-emerald-700 border-emerald-200",
				dotBg: "bg-emerald-500",
				typeLabel: "Resolved Issue"
			};
			case "announcement": return {
				icon: Megaphone,
				iconBg: "bg-blue-100 text-blue-700 border-blue-200",
				dotBg: "bg-blue-500",
				typeLabel: "Notice"
			};
			default: return {
				icon: Sparkles,
				iconBg: "bg-slate-100 text-slate-700 border-slate-200",
				dotBg: "bg-slate-500",
				typeLabel: "Activity"
			};
		}
	};
	const displayedList = compact ? filteredActivities.slice(0, 5) : filteredActivities;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-gradient-to-r from-red-800 via-amber-900 to-red-900 text-white rounded-2xl p-4 sm:p-5 shadow-sm border border-red-700/50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-[11px] font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Real-Time Community Pulse" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg sm:text-xl font-black tracking-tight text-white flex items-center gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Member Activity Timeline" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-amber-100/80",
								children: "Live updates on poll decisions, resolved reports, and new devotees joining our mandali."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 self-start sm:self-auto flex-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-3 py-1.5 bg-black/30 backdrop-blur-xs rounded-xl border border-white/10 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[10px] text-amber-200 uppercase font-bold",
									children: "Approved"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-black text-white tabular-nums",
									children: members.length
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-3 py-1.5 bg-black/30 backdrop-blur-xs rounded-xl border border-white/10 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[10px] text-amber-200 uppercase font-bold",
									children: "Decisions"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-black text-white tabular-nums",
									children: polls.length
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-3 py-1.5 bg-black/30 backdrop-blur-xs rounded-xl border border-white/10 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[10px] text-emerald-300 uppercase font-bold",
									children: "Solved"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-black text-emerald-300 tabular-nums",
									children: issues.filter((i) => i.status === "resolved").length
								})]
							})
						]
					})]
				})
			}),
			!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs font-semibold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setSelectedFilter("all"),
							className: `px-3 py-1.5 rounded-xl transition shrink-0 ${selectedFilter === "all" ? "bg-red-600 text-white shadow-xs" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"}`,
							children: [
								"All Activities (",
								activities.length,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setSelectedFilter("poll_vote"),
							className: `px-3 py-1.5 rounded-xl transition shrink-0 flex items-center gap-1.5 ${selectedFilter === "poll_vote" ? "bg-amber-600 text-white shadow-xs" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vote, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Polls & Decisions (",
								polls.length,
								")"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setSelectedFilter("issue_resolved"),
							className: `px-3 py-1.5 rounded-xl transition shrink-0 flex items-center gap-1.5 ${selectedFilter === "issue_resolved" ? "bg-emerald-600 text-white shadow-xs" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Issues Solved (",
								issues.filter((i) => i.status === "resolved").length,
								")"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setSelectedFilter("member_joined"),
							className: `px-3 py-1.5 rounded-xl transition shrink-0 flex items-center gap-1.5 ${selectedFilter === "member_joined" ? "bg-purple-600 text-white shadow-xs" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"New Members (",
								members.length,
								")"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setSelectedFilter("announcement"),
							className: `px-3 py-1.5 rounded-xl transition shrink-0 flex items-center gap-1.5 ${selectedFilter === "announcement" ? "bg-blue-600 text-white shadow-xs" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Notices (",
								announcements.length,
								")"
							] })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative shrink-0 sm:w-60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: "Search actions or members...",
						className: "w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-red-500"
					})]
				})]
			}),
			displayedList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-8 bg-white rounded-2xl border border-dashed border-slate-200 text-center space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-8 h-8 text-amber-500 mx-auto opacity-70" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-bold text-slate-700",
						children: "No community activity found"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 max-w-sm mx-auto",
						children: searchQuery ? "Try modifying your search query or clear the filter." : "As members join, cast votes in polls, and report community issues, actions will appear here."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative pl-4 sm:pl-6 space-y-4 before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200",
				children: displayedList.map((item) => {
					const meta = getActivityMeta(item.type);
					const IconComponent = meta.icon;
					const itemReactions = reactions[item.id] || {
						namaste: 0,
						clap: 0,
						heart: 0
					};
					const relatedPoll = item.type.startsWith("poll_") ? polls.find((p) => p.id === item.targetId) : void 0;
					const relatedMember = item.type === "member_joined" ? members.find((m) => m.id === item.targetId) : void 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `absolute -left-6 sm:-left-8 top-3 w-8 h-8 rounded-full border-2 border-white shadow-xs flex items-center justify-center shrink-0 ${meta.iconBg} ring-2 ring-white`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconComponent, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white rounded-2xl border border-slate-200/90 hover:border-amber-300 p-4 sm:p-5 shadow-2xs hover:shadow-sm transition-all space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [item.actorAvatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: item.actorAvatar,
												alt: item.actorName,
												className: "w-7 h-7 rounded-full object-cover border border-slate-200"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-7 h-7 rounded-full bg-gradient-to-br from-red-600 to-amber-600 text-white font-bold text-[11px] flex items-center justify-center",
												children: item.actorName.charAt(0)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-bold text-slate-900",
													children: item.actorName
												}), item.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700",
													children: item.badge
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] text-slate-400 flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatTimeAgo(item.timestamp) }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-300",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-500 font-medium",
														children: meta.typeLabel
													})
												]
											})] })]
										}),
										item.type.startsWith("poll_") && onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => onNavigate("discussions"),
											className: "text-[11px] font-bold text-amber-700 hover:text-amber-800 bg-amber-50 hover:bg-amber-100 px-2.5 py-1 rounded-lg transition flex items-center gap-1 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Poll" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3 h-3" })]
										}),
										item.type === "member_joined" && relatedMember && onOpenMemberQR && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => onOpenMemberQR(relatedMember),
											className: "text-[11px] font-bold text-purple-700 hover:text-purple-800 bg-purple-50 hover:bg-purple-100 px-2.5 py-1 rounded-lg transition flex items-center gap-1 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Event Pass" })]
										}),
										item.type === "issue_resolved" && onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => onNavigate("issues"),
											className: "text-[11px] font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-lg transition flex items-center gap-1 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Inspect" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3 h-3" })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-bold text-slate-900 group-hover:text-red-700 transition-colors",
											children: item.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-600 leading-relaxed",
											children: item.description
										}),
										relatedPoll && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2.5 p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between text-[11px]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-bold text-amber-900 flex items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-3.5 h-3.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Voting Summary" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-amber-800 font-semibold tabular-nums",
														children: [relatedPoll.totalVotes || 0, " votes recorded"]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "space-y-1.5",
													children: relatedPoll.options.slice(0, 2).map((opt) => {
														const total = relatedPoll.totalVotes || 0;
														const count = opt.votes || 0;
														const pct = total > 0 ? Math.round(count / total * 100) : 0;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "space-y-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between text-[10px] font-semibold text-slate-700",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.text }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "tabular-nums text-amber-900",
																	children: [
																		pct,
																		"% (",
																		count,
																		")"
																	]
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "h-1.5 w-full bg-amber-200/60 rounded-full overflow-hidden",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																	className: "h-full bg-amber-600 rounded-full transition-all duration-500",
																	style: { width: `${pct}%` }
																})
															})]
														}, opt.id);
													})
												}),
												onSharePollToChat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "pt-1 flex items-center justify-between",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => onSharePollToChat(relatedPoll),
														className: "inline-flex items-center gap-1.5 text-[11px] font-bold text-red-700 hover:text-red-800 hover:underline cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Discuss results in Chat" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-amber-700 font-medium",
														children: relatedPoll.status === "closed" ? "Final Decision" : "Active Poll"
													})]
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-slate-100 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleReaction(item.id, "namaste"),
												className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs transition active:scale-95 ${itemReactions.userLiked === "namaste" ? "bg-amber-100 text-amber-900 font-bold border border-amber-300" : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200"}`,
												title: "Jai Ganesha / Namaste",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🙏" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] tabular-nums",
													children: itemReactions.namaste > 0 ? itemReactions.namaste : "Namaste"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleReaction(item.id, "clap"),
												className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs transition active:scale-95 ${itemReactions.userLiked === "clap" ? "bg-red-100 text-red-900 font-bold border border-red-300" : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200"}`,
												title: "Applaud / Bravo",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "👏" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] tabular-nums",
													children: itemReactions.clap > 0 ? itemReactions.clap : "Approve"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleReaction(item.id, "heart"),
												className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs transition active:scale-95 ${itemReactions.userLiked === "heart" ? "bg-pink-100 text-pink-900 font-bold border border-pink-300" : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200"}`,
												title: "Love / Seva",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: `w-3.5 h-3.5 ${itemReactions.userLiked === "heart" ? "fill-pink-600 text-pink-600" : "text-slate-400"}` }), itemReactions.heart > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] tabular-nums font-semibold",
													children: itemReactions.heart
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-slate-400",
										children: "Community action"
									})]
								})
							]
						})]
					}, item.id);
				})
			}),
			compact && activities.length > 5 && onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-center pt-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => onNavigate("members"),
					className: "inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-red-700 hover:text-red-800 bg-red-50 hover:bg-red-100 rounded-xl transition",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"View Complete Member Activity Timeline (",
						activities.length,
						")"
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5" })]
				})
			})
		]
	});
};
//#endregion
//#region src/views/HomeView.tsx
var HomeView = ({ settings, members = [], announcements = [], emergencies = [], polls = [], issues = [], onNavigate, onOpenJoin, onOpenEmergency, onOpenAuth }) => {
	const { isLoggedIn, currentUser } = useAuth();
	const { isKannada, toggleLanguage, tr } = useLanguage();
	const safeMembers = members || [];
	const safeAnnouncements = announcements || [];
	const safePolls = polls || [];
	const approvedMemberCount = safeMembers.length;
	const latestAnnouncement = safeAnnouncements[0] || null;
	const upcoming24h = import_react.useMemo(() => getUpcoming24hItems(safePolls, safeAnnouncements), [safePolls, safeAnnouncements]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 pb-12 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-700 via-red-800 to-amber-900 text-white p-6 sm:p-8 shadow-xl border border-red-600/50",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute -right-8 -bottom-8 opacity-15 pointer-events-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GaneshLogo, {
							size: "xl",
							customUrl: settings.logoUrl,
							className: "w-56 h-56"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "shrink-0 p-1.5 bg-white/10 backdrop-blur-md rounded-full ring-2 ring-amber-400/60 shadow-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GaneshLogo, {
								size: "xl",
								customUrl: settings.logoUrl
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-center sm:justify-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-200 text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Village Community Platform", "ಗ್ರಾಮ ಸಮುದಾಯ ವೇದಿಕೆ") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: toggleLanguage,
										className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold transition cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isKannada ? "Switch to English" : "ಕನ್ನಡದಲ್ಲಿ ಓದಿ" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-2xl sm:text-3xl font-extrabold tracking-tight text-white",
									children: isKannada ? "ಗಣೇಶ ಮಿತ್ರ ಮಂಡಳಿ (ಹೆಚ್. ಹೊಸಹಳ್ಳಿ)" : settings.mandaliName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold tracking-wide text-amber-200/90 uppercase",
									children: isKannada ? "ಹೆಚ್. ಹೊಸಹಳ್ಳಿ ಗ್ರಾಮ · ಭಕ್ತಿ · ಏಕತೆ · ಸೇವೆ" : settings.villageName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-amber-100/80 max-w-xl pt-1 leading-relaxed",
									children: isKannada ? "ಗಣೇಶ ಚತುರ್ಥಿ ಉತ್ಸವ, ಮಹಾಪೂಜೆ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಗ್ರಾಮದ ಒಗ್ಗಟ್ಟಿನ ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ವೇದಿಕೆ." : settings.bannerText || "Official digital portal for Ganesh Chaturthi celebrations, village decisions, and mutual support."
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 pt-5 border-t border-red-600/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-black/20 rounded-2xl backdrop-blur-xs border border-white/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-medium text-amber-200/90",
									children: tr("Approved Members", "ಅನುಮೋದಿತ ಸದಸ್ಯರು")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-2xl font-black tracking-tight text-white mt-0.5 tabular-nums",
									children: approvedMemberCount
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-black/20 rounded-2xl backdrop-blur-xs border border-white/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-medium text-amber-200/90",
									children: tr("Official Notices", "ಅಧಿಕೃತ ಪ್ರಕಟಣೆಗಳು")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-2xl font-black tracking-tight text-white mt-0.5 tabular-nums",
									children: announcements.length
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-2 sm:col-span-1 p-3 bg-black/20 rounded-2xl backdrop-blur-xs border border-white/10 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-medium text-amber-200/90",
									children: tr("Your Status", "ನಿಮ್ಮ ಸ್ಥಿತಿ")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold text-white mt-0.5 uppercase tracking-wide",
									children: currentUser?.role === "admin" ? tr("Administrator", "ಆಡಳಿತಗಾರರು") : currentUser?.role === "member" ? tr("Approved Member", "ಮಂಡಳಿ ಸದಸ್ಯರು") : tr("Public Visitor", "ಸಾರ್ವಜನಿಕ ಭಕ್ತರು")
								})] }), !isLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: onOpenAuth,
									className: "px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-bold transition shadow-xs",
									children: tr("Sign In", "ಲಾಗಿನ್")
								})]
							})
						]
					})
				]
			}),
			upcoming24h.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-red-500/15 border-2 border-amber-400 shadow-sm animate-in fade-in space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2 rounded-xl bg-amber-500 text-white shadow-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-5 h-5 animate-bounce" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-extrabold text-slate-950 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("24-Hour Reminders & Approaching Deadlines", "24-ಗಂಟೆಗಳ ಜ್ಞಾಪನೆಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black uppercase",
								children: [
									upcoming24h.length,
									" ",
									tr("Urgent", "ತುರ್ತು")
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600",
							children: tr("Automated reminders have been dispatched to all members for items occurring within 24 hours.", "ಮುಂದಿನ 24 ಗಂಟೆಗಳಲ್ಲಿ ನಡೆಯಲಿರುವ ಕಾರ್ಯಕ್ರಮಗಳ ಕುರಿತು ಎಲ್ಲಾ ಸದಸ್ಯರಿಗೆ ಜ್ಞಾಪನೆ ಕಳುಹಿಸಲಾಗಿದೆ.")
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => onNavigate("notifications"),
						className: "text-xs font-bold text-red-700 hover:text-red-800 hover:underline flex items-center gap-0.5 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("View All", "ಎಲ್ಲವನ್ನೂ ನೋಡಿ") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1",
					children: upcoming24h.slice(0, 2).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => onNavigate(item.type === "poll" ? "discussions" : "announcements"),
						className: "p-3 bg-white rounded-2xl border border-amber-200 shadow-2xs hover:border-amber-400 transition cursor-pointer flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-[10px] font-bold text-amber-800 uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.type === "poll" ? "📊 Poll Deadline" : "📅 Village Event" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-red-700 font-extrabold",
										children: [
											item.hoursRemaining > 0 ? `${item.hoursRemaining}h ` : "",
											item.minutesRemaining,
											"m remaining"
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-xs font-bold text-slate-900 truncate mt-0.5",
								children: item.title
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "px-2.5 py-1 text-xs font-bold rounded-xl bg-amber-100 text-amber-950 shrink-0",
							children: item.type === "poll" ? tr("Vote", "ಮತ ನೀಡಿ") : tr("View", "ನೋಡಿ")
						})]
					}, `${item.type}_${item.id}`))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-bold text-slate-800 dark:text-slate-100 tracking-tight",
					children: tr("Quick Actions & Festival Features", "ತ್ವರಿತ ಸೇವೆಗಳು ಮತ್ತು ಉತ್ಸವ ವಿಭಾಗಗಳು")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onNavigate("cultural"),
							className: "flex flex-col items-start p-4 bg-gradient-to-br from-red-50/90 to-rose-50/70 hover:from-red-100/90 hover:to-rose-100/80 rounded-2xl border border-red-300/90 shadow-xs transition text-left group cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform shadow-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5 stroke-[2.2]" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-extrabold text-red-950 group-hover:text-red-700 transition-colors",
									children: tr("CULTURAL PROGRAMS", "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-red-900/80 mt-0.5",
									children: tr("Add & manage culturals per program", "ಸದಸ್ಯರು ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಸೇರಿಸಬಹುದು")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onNavigate("notifications"),
							className: "flex flex-col items-start p-4 bg-gradient-to-br from-amber-50/90 to-orange-50/70 hover:from-amber-100/90 hover:to-orange-100/80 rounded-2xl border border-amber-300/90 shadow-xs transition text-left group cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform shadow-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-5 h-5 stroke-[2.2]" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-extrabold text-amber-950 group-hover:text-red-700 transition-colors",
									children: tr("REMINDERS & ALERTS", "ಜ್ಞಾಪನೆಗಳು ಮತ್ತು ಅಲರ್ಟ್")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-amber-900/80 mt-0.5",
									children: tr("Schedule reminders & device popups", "ಕಾರ್ಯಕ್ರಮಗಳ ಜ್ಞಾಪನೆ ಮತ್ತು ಪಾಪ್-ಅಪ್")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: onOpenJoin,
							className: "flex flex-col items-start p-4 bg-white hover:bg-red-50/50 rounded-2xl border border-slate-200/90 shadow-xs hover:border-red-300 transition text-left group cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-5 h-5 stroke-[2.2]" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-slate-900 group-hover:text-red-700 transition-colors",
									children: tr("JOIN MANDALI", "ಮಂಡಳಿ ಸೇರಿ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500 mt-0.5",
									children: tr("Apply for membership", "ಸದಸ್ಯತ್ವಕ್ಕಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onNavigate("members"),
							className: "flex flex-col items-start p-4 bg-white hover:bg-amber-50/50 rounded-2xl border border-slate-200/90 shadow-xs hover:border-amber-300 transition text-left group cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 stroke-[2.2]" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-slate-900 group-hover:text-amber-800 transition-colors",
									children: tr("MEMBERS", "ಸದಸ್ಯರ ಪಟ್ಟಿ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500 mt-0.5",
									children: tr("Approved village roster", "ಅನುಮೋದಿತ ಗ್ರಾಮ ಸದಸ್ಯರು")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onNavigate("chat"),
							className: "flex flex-col items-start p-4 bg-white hover:bg-emerald-50/50 rounded-2xl border border-slate-200/90 shadow-xs hover:border-emerald-300 transition text-left group cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-5 h-5 stroke-[2.2]" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-colors",
									children: tr("CHAT", "ಮಂಡಳಿ ಚಾಟ್")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500 mt-0.5",
									children: tr("Real-time mandali group", "ನೇರ ಸಮುದಾಯ ಸಂಭಾಷಣೆ")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onNavigate("announcements"),
							className: "flex flex-col items-start p-4 bg-white hover:bg-blue-50/50 rounded-2xl border border-slate-200/90 shadow-xs hover:border-blue-300 transition text-left group cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "w-5 h-5 stroke-[2.2]" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-slate-900 group-hover:text-blue-700 transition-colors",
									children: tr("ANNOUNCEMENTS", "ಪ್ರಕಟಣೆಗಳು")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500 mt-0.5",
									children: tr("Pooja & event schedules", "ಪೂಜೆ ಮತ್ತು ಕಾರ್ಯಕ್ರಮದ ವಿವರ")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onNavigate("issues"),
							className: "flex flex-col items-start p-4 bg-white hover:bg-orange-50/50 rounded-2xl border border-slate-200/90 shadow-xs hover:border-orange-300 transition text-left group cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-5 h-5 stroke-[2.2]" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-slate-900 group-hover:text-orange-700 transition-colors",
									children: tr("REPORT ISSUE", "ಸಮಸ್ಯೆ ತಿಳಿಸಿ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500 mt-0.5",
									children: tr("Electricity, sound, water", "ವಿದ್ಯುತ್, ಧ್ವನಿವರ್ಧಕ, ನೀರು")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => onNavigate("drive"),
							className: "flex flex-col items-start p-4 bg-white hover:bg-amber-50/50 rounded-2xl border border-slate-200/90 shadow-xs hover:border-amber-300 transition text-left group cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-5 h-5 stroke-[2.2]" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-slate-900 group-hover:text-amber-700 transition-colors",
									children: tr("DRIVE ARCHIVE", "ಡಿಜಿಟಲ್ ಡ್ರೈವ್")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500 mt-0.5",
									children: tr("Circulars, receipts, photos", "ರಸೀದಿಗಳು ಮತ್ತು ದಾಖಲೆಗಳು")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: onOpenEmergency,
							className: "flex flex-col items-start p-4 bg-gradient-to-br from-red-50 to-red-100/60 hover:from-red-100 hover:to-red-200/80 rounded-2xl border border-red-300 shadow-xs transition text-left group cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform shadow-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-5 h-5 animate-pulse stroke-[2.2]" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-black text-red-700",
									children: tr("EMERGENCY", "ತುರ್ತು ಎಚ್ಚರಿಕೆ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-red-600/90 mt-0.5 font-medium",
									children: tr("Instant village alert", "ತಕ್ಷಣದ ಗ್ರಾಮ ತುರ್ತು ಕರೆ")
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-bold text-slate-800 tracking-tight flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "w-4 h-4 text-red-600" }), tr("Latest Mandali Announcement", "ಇತ್ತೀಚಿನ ಮಂಡಳಿ ಪ್ರಕಟಣೆ")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => onNavigate("announcements"),
						className: "text-xs font-semibold text-red-600 hover:text-red-700 flex items-center",
						children: [
							tr("View all", "ಎಲ್ಲವನ್ನೂ ನೋಡಿ"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })
						]
					})]
				}), latestAnnouncement ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-amber-300 transition space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs text-slate-500",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-red-700",
								children: latestAnnouncement.category
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums",
								children: new Date(latestAnnouncement.createdAt).toLocaleDateString()
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-slate-900 leading-snug",
							children: latestAnnouncement.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600 line-clamp-2 leading-relaxed",
							children: latestAnnouncement.content
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2 text-[11px] text-slate-500 flex items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Author: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: latestAnnouncement.authorName })] })
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 bg-white rounded-2xl border border-dashed border-slate-200 text-center space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-slate-700",
						children: "No announcements posted yet."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-slate-400",
						children: "Mandali administrators will publish pooja schedules and meeting notices here."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-bold text-slate-800 tracking-tight flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-4 h-4 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Community Pulse & Member Activity" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => onNavigate("members"),
						className: "text-xs font-semibold text-red-600 hover:text-red-700 flex items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View All" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberActivity, {
					members,
					polls,
					issues,
					announcements,
					emergencies,
					onNavigate,
					onSharePollToChat: () => onNavigate("chat"),
					compact: true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 bg-gradient-to-r from-amber-50 to-orange-50/60 rounded-2xl border border-amber-200/80 shadow-xs flex items-start gap-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-2.5 rounded-xl bg-amber-100 text-amber-800 shrink-0 mt-0.5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs font-bold text-amber-950 uppercase tracking-wide",
							children: "Ganesh Chaturthi Preparations — H. Hosahalli"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-amber-900/80 leading-relaxed",
							children: "All devotees and village volunteers are welcome to participate in mandapa decoration, prasada seva, cultural rehearsals, and pooja arrangements."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => onNavigate("discussions"),
								className: "text-xs font-bold text-red-700 hover:text-red-800 hover:underline flex items-center gap-1",
								children: ["Participate in Committee Discussions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
							})
						})
					]
				})]
			})
		]
	});
};
//#endregion
//#region src/components/EmptyState.tsx
var EmptyState = ({ icon: Icon, title, description, actionText, onAction, className = "" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex flex-col items-center justify-center p-8 text-center bg-white/60 rounded-2xl border border-dashed border-slate-200/90 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-12 h-12 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center mb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-6 h-6 stroke-[1.75]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-base font-bold text-slate-800",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-slate-500 max-w-xs",
				children: description
			}),
			actionText && onAction && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: onAction,
				className: "mt-4 px-4 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 active:scale-95 rounded-lg shadow-xs transition-all",
				children: actionText
			})
		]
	});
};
//#endregion
//#region node_modules/qrcode/lib/can-promise.js
var require_can_promise = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = function() {
		return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/utils.js
var require_utils$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
	var toSJISFunction;
	var CODEWORDS_COUNT = [
		0,
		26,
		44,
		70,
		100,
		134,
		172,
		196,
		242,
		292,
		346,
		404,
		466,
		532,
		581,
		655,
		733,
		815,
		901,
		991,
		1085,
		1156,
		1258,
		1364,
		1474,
		1588,
		1706,
		1828,
		1921,
		2051,
		2185,
		2323,
		2465,
		2611,
		2761,
		2876,
		3034,
		3196,
		3362,
		3532,
		3706
	];
	/**
	* Returns the QR Code size for the specified version
	*
	* @param  {Number} version QR Code version
	* @return {Number}         size of QR code
	*/
	exports.getSymbolSize = function getSymbolSize(version) {
		if (!version) throw new Error("\"version\" cannot be null or undefined");
		if (version < 1 || version > 40) throw new Error("\"version\" should be in range from 1 to 40");
		return version * 4 + 17;
	};
	/**
	* Returns the total number of codewords used to store data and EC information.
	*
	* @param  {Number} version QR Code version
	* @return {Number}         Data length in bits
	*/
	exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
		return CODEWORDS_COUNT[version];
	};
	/**
	* Encode data with Bose-Chaudhuri-Hocquenghem
	*
	* @param  {Number} data Value to encode
	* @return {Number}      Encoded value
	*/
	exports.getBCHDigit = function(data) {
		let digit = 0;
		while (data !== 0) {
			digit++;
			data >>>= 1;
		}
		return digit;
	};
	exports.setToSJISFunction = function setToSJISFunction(f) {
		if (typeof f !== "function") throw new Error("\"toSJISFunc\" is not a valid function.");
		toSJISFunction = f;
	};
	exports.isKanjiModeEnabled = function() {
		return typeof toSJISFunction !== "undefined";
	};
	exports.toSJIS = function toSJIS(kanji) {
		return toSJISFunction(kanji);
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = /* @__PURE__ */ __commonJSMin(((exports) => {
	exports.L = { bit: 1 };
	exports.M = { bit: 0 };
	exports.Q = { bit: 3 };
	exports.H = { bit: 2 };
	function fromString(string) {
		if (typeof string !== "string") throw new Error("Param is not a string");
		switch (string.toLowerCase()) {
			case "l":
			case "low": return exports.L;
			case "m":
			case "medium": return exports.M;
			case "q":
			case "quartile": return exports.Q;
			case "h":
			case "high": return exports.H;
			default: throw new Error("Unknown EC Level: " + string);
		}
	}
	exports.isValid = function isValid(level) {
		return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
	};
	exports.from = function from(value, defaultValue) {
		if (exports.isValid(value)) return value;
		try {
			return fromString(value);
		} catch (e) {
			return defaultValue;
		}
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function BitBuffer() {
		this.buffer = [];
		this.length = 0;
	}
	BitBuffer.prototype = {
		get: function(index) {
			const bufIndex = Math.floor(index / 8);
			return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
		},
		put: function(num, length) {
			for (let i = 0; i < length; i++) this.putBit((num >>> length - i - 1 & 1) === 1);
		},
		getLengthInBits: function() {
			return this.length;
		},
		putBit: function(bit) {
			const bufIndex = Math.floor(this.length / 8);
			if (this.buffer.length <= bufIndex) this.buffer.push(0);
			if (bit) this.buffer[bufIndex] |= 128 >>> this.length % 8;
			this.length++;
		}
	};
	module.exports = BitBuffer;
}));
//#endregion
//#region node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* Helper class to handle QR Code symbol modules
	*
	* @param {Number} size Symbol size
	*/
	function BitMatrix(size) {
		if (!size || size < 1) throw new Error("BitMatrix size must be defined and greater than 0");
		this.size = size;
		this.data = new Uint8Array(size * size);
		this.reservedBit = new Uint8Array(size * size);
	}
	/**
	* Set bit value at specified location
	* If reserved flag is set, this bit will be ignored during masking process
	*
	* @param {Number}  row
	* @param {Number}  col
	* @param {Boolean} value
	* @param {Boolean} reserved
	*/
	BitMatrix.prototype.set = function(row, col, value, reserved) {
		const index = row * this.size + col;
		this.data[index] = value;
		if (reserved) this.reservedBit[index] = true;
	};
	/**
	* Returns bit value at specified location
	*
	* @param  {Number}  row
	* @param  {Number}  col
	* @return {Boolean}
	*/
	BitMatrix.prototype.get = function(row, col) {
		return this.data[row * this.size + col];
	};
	/**
	* Applies xor operator at specified location
	* (used during masking process)
	*
	* @param {Number}  row
	* @param {Number}  col
	* @param {Boolean} value
	*/
	BitMatrix.prototype.xor = function(row, col, value) {
		this.data[row * this.size + col] ^= value;
	};
	/**
	* Check if bit at specified location is reserved
	*
	* @param {Number}   row
	* @param {Number}   col
	* @return {Boolean}
	*/
	BitMatrix.prototype.isReserved = function(row, col) {
		return this.reservedBit[row * this.size + col];
	};
	module.exports = BitMatrix;
}));
//#endregion
//#region node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Alignment pattern are fixed reference pattern in defined positions
	* in a matrix symbology, which enables the decode software to re-synchronise
	* the coordinate mapping of the image modules in the event of moderate amounts
	* of distortion of the image.
	*
	* Alignment patterns are present only in QR Code symbols of version 2 or larger
	* and their number depends on the symbol version.
	*/
	var getSymbolSize = require_utils$1().getSymbolSize;
	/**
	* Calculate the row/column coordinates of the center module of each alignment pattern
	* for the specified QR Code version.
	*
	* The alignment patterns are positioned symmetrically on either side of the diagonal
	* running from the top left corner of the symbol to the bottom right corner.
	*
	* Since positions are simmetrical only half of the coordinates are returned.
	* Each item of the array will represent in turn the x and y coordinate.
	* @see {@link getPositions}
	*
	* @param  {Number} version QR Code version
	* @return {Array}          Array of coordinate
	*/
	exports.getRowColCoords = function getRowColCoords(version) {
		if (version === 1) return [];
		const posCount = Math.floor(version / 7) + 2;
		const size = getSymbolSize(version);
		const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
		const positions = [size - 7];
		for (let i = 1; i < posCount - 1; i++) positions[i] = positions[i - 1] - intervals;
		positions.push(6);
		return positions.reverse();
	};
	/**
	* Returns an array containing the positions of each alignment pattern.
	* Each array's element represent the center point of the pattern as (x, y) coordinates
	*
	* Coordinates are calculated expanding the row/column coordinates returned by {@link getRowColCoords}
	* and filtering out the items that overlaps with finder pattern
	*
	* @example
	* For a Version 7 symbol {@link getRowColCoords} returns values 6, 22 and 38.
	* The alignment patterns, therefore, are to be centered on (row, column)
	* positions (6,22), (22,6), (22,22), (22,38), (38,22), (38,38).
	* Note that the coordinates (6,6), (6,38), (38,6) are occupied by finder patterns
	* and are not therefore used for alignment patterns.
	*
	* let pos = getPositions(7)
	* // [[6,22], [22,6], [22,22], [22,38], [38,22], [38,38]]
	*
	* @param  {Number} version QR Code version
	* @return {Array}          Array of coordinates
	*/
	exports.getPositions = function getPositions(version) {
		const coords = [];
		const pos = exports.getRowColCoords(version);
		const posLength = pos.length;
		for (let i = 0; i < posLength; i++) for (let j = 0; j < posLength; j++) {
			if (i === 0 && j === 0 || i === 0 && j === posLength - 1 || i === posLength - 1 && j === 0) continue;
			coords.push([pos[i], pos[j]]);
		}
		return coords;
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = /* @__PURE__ */ __commonJSMin(((exports) => {
	var getSymbolSize = require_utils$1().getSymbolSize;
	var FINDER_PATTERN_SIZE = 7;
	/**
	* Returns an array containing the positions of each finder pattern.
	* Each array's element represent the top-left point of the pattern as (x, y) coordinates
	*
	* @param  {Number} version QR Code version
	* @return {Array}          Array of coordinates
	*/
	exports.getPositions = function getPositions(version) {
		const size = getSymbolSize(version);
		return [
			[0, 0],
			[size - FINDER_PATTERN_SIZE, 0],
			[0, size - FINDER_PATTERN_SIZE]
		];
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Data mask pattern reference
	* @type {Object}
	*/
	exports.Patterns = {
		PATTERN000: 0,
		PATTERN001: 1,
		PATTERN010: 2,
		PATTERN011: 3,
		PATTERN100: 4,
		PATTERN101: 5,
		PATTERN110: 6,
		PATTERN111: 7
	};
	/**
	* Weighted penalty scores for the undesirable features
	* @type {Object}
	*/
	var PenaltyScores = {
		N1: 3,
		N2: 3,
		N3: 40,
		N4: 10
	};
	/**
	* Check if mask pattern value is valid
	*
	* @param  {Number}  mask    Mask pattern
	* @return {Boolean}         true if valid, false otherwise
	*/
	exports.isValid = function isValid(mask) {
		return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
	};
	/**
	* Returns mask pattern from a value.
	* If value is not valid, returns undefined
	*
	* @param  {Number|String} value        Mask pattern value
	* @return {Number}                     Valid mask pattern or undefined
	*/
	exports.from = function from(value) {
		return exports.isValid(value) ? parseInt(value, 10) : void 0;
	};
	/**
	* Find adjacent modules in row/column with the same color
	* and assign a penalty value.
	*
	* Points: N1 + i
	* i is the amount by which the number of adjacent modules of the same color exceeds 5
	*/
	exports.getPenaltyN1 = function getPenaltyN1(data) {
		const size = data.size;
		let points = 0;
		let sameCountCol = 0;
		let sameCountRow = 0;
		let lastCol = null;
		let lastRow = null;
		for (let row = 0; row < size; row++) {
			sameCountCol = sameCountRow = 0;
			lastCol = lastRow = null;
			for (let col = 0; col < size; col++) {
				let module = data.get(row, col);
				if (module === lastCol) sameCountCol++;
				else {
					if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
					lastCol = module;
					sameCountCol = 1;
				}
				module = data.get(col, row);
				if (module === lastRow) sameCountRow++;
				else {
					if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
					lastRow = module;
					sameCountRow = 1;
				}
			}
			if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
			if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
		}
		return points;
	};
	/**
	* Find 2x2 blocks with the same color and assign a penalty value
	*
	* Points: N2 * (m - 1) * (n - 1)
	*/
	exports.getPenaltyN2 = function getPenaltyN2(data) {
		const size = data.size;
		let points = 0;
		for (let row = 0; row < size - 1; row++) for (let col = 0; col < size - 1; col++) {
			const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
			if (last === 4 || last === 0) points++;
		}
		return points * PenaltyScores.N2;
	};
	/**
	* Find 1:1:3:1:1 ratio (dark:light:dark:light:dark) pattern in row/column,
	* preceded or followed by light area 4 modules wide
	*
	* Points: N3 * number of pattern found
	*/
	exports.getPenaltyN3 = function getPenaltyN3(data) {
		const size = data.size;
		let points = 0;
		let bitsCol = 0;
		let bitsRow = 0;
		for (let row = 0; row < size; row++) {
			bitsCol = bitsRow = 0;
			for (let col = 0; col < size; col++) {
				bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
				if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
				bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
				if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
			}
		}
		return points * PenaltyScores.N3;
	};
	/**
	* Calculate proportion of dark modules in entire symbol
	*
	* Points: N4 * k
	*
	* k is the rating of the deviation of the proportion of dark modules
	* in the symbol from 50% in steps of 5%
	*/
	exports.getPenaltyN4 = function getPenaltyN4(data) {
		let darkCount = 0;
		const modulesCount = data.data.length;
		for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
		return Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10) * PenaltyScores.N4;
	};
	/**
	* Return mask value at given position
	*
	* @param  {Number} maskPattern Pattern reference value
	* @param  {Number} i           Row
	* @param  {Number} j           Column
	* @return {Boolean}            Mask value
	*/
	function getMaskAt(maskPattern, i, j) {
		switch (maskPattern) {
			case exports.Patterns.PATTERN000: return (i + j) % 2 === 0;
			case exports.Patterns.PATTERN001: return i % 2 === 0;
			case exports.Patterns.PATTERN010: return j % 3 === 0;
			case exports.Patterns.PATTERN011: return (i + j) % 3 === 0;
			case exports.Patterns.PATTERN100: return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
			case exports.Patterns.PATTERN101: return i * j % 2 + i * j % 3 === 0;
			case exports.Patterns.PATTERN110: return (i * j % 2 + i * j % 3) % 2 === 0;
			case exports.Patterns.PATTERN111: return (i * j % 3 + (i + j) % 2) % 2 === 0;
			default: throw new Error("bad maskPattern:" + maskPattern);
		}
	}
	/**
	* Apply a mask pattern to a BitMatrix
	*
	* @param  {Number}    pattern Pattern reference number
	* @param  {BitMatrix} data    BitMatrix data
	*/
	exports.applyMask = function applyMask(pattern, data) {
		const size = data.size;
		for (let col = 0; col < size; col++) for (let row = 0; row < size; row++) {
			if (data.isReserved(row, col)) continue;
			data.xor(row, col, getMaskAt(pattern, row, col));
		}
	};
	/**
	* Returns the best mask pattern for data
	*
	* @param  {BitMatrix} data
	* @return {Number} Mask pattern reference number
	*/
	exports.getBestMask = function getBestMask(data, setupFormatFunc) {
		const numPatterns = Object.keys(exports.Patterns).length;
		let bestPattern = 0;
		let lowerPenalty = Infinity;
		for (let p = 0; p < numPatterns; p++) {
			setupFormatFunc(p);
			exports.applyMask(p, data);
			const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
			exports.applyMask(p, data);
			if (penalty < lowerPenalty) {
				lowerPenalty = penalty;
				bestPattern = p;
			}
		}
		return bestPattern;
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = /* @__PURE__ */ __commonJSMin(((exports) => {
	var ECLevel = require_error_correction_level();
	var EC_BLOCKS_TABLE = [
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		1,
		2,
		2,
		1,
		2,
		2,
		4,
		1,
		2,
		4,
		4,
		2,
		4,
		4,
		4,
		2,
		4,
		6,
		5,
		2,
		4,
		6,
		6,
		2,
		5,
		8,
		8,
		4,
		5,
		8,
		8,
		4,
		5,
		8,
		11,
		4,
		8,
		10,
		11,
		4,
		9,
		12,
		16,
		4,
		9,
		16,
		16,
		6,
		10,
		12,
		18,
		6,
		10,
		17,
		16,
		6,
		11,
		16,
		19,
		6,
		13,
		18,
		21,
		7,
		14,
		21,
		25,
		8,
		16,
		20,
		25,
		8,
		17,
		23,
		25,
		9,
		17,
		23,
		34,
		9,
		18,
		25,
		30,
		10,
		20,
		27,
		32,
		12,
		21,
		29,
		35,
		12,
		23,
		34,
		37,
		12,
		25,
		34,
		40,
		13,
		26,
		35,
		42,
		14,
		28,
		38,
		45,
		15,
		29,
		40,
		48,
		16,
		31,
		43,
		51,
		17,
		33,
		45,
		54,
		18,
		35,
		48,
		57,
		19,
		37,
		51,
		60,
		19,
		38,
		53,
		63,
		20,
		40,
		56,
		66,
		21,
		43,
		59,
		70,
		22,
		45,
		62,
		74,
		24,
		47,
		65,
		77,
		25,
		49,
		68,
		81
	];
	var EC_CODEWORDS_TABLE = [
		7,
		10,
		13,
		17,
		10,
		16,
		22,
		28,
		15,
		26,
		36,
		44,
		20,
		36,
		52,
		64,
		26,
		48,
		72,
		88,
		36,
		64,
		96,
		112,
		40,
		72,
		108,
		130,
		48,
		88,
		132,
		156,
		60,
		110,
		160,
		192,
		72,
		130,
		192,
		224,
		80,
		150,
		224,
		264,
		96,
		176,
		260,
		308,
		104,
		198,
		288,
		352,
		120,
		216,
		320,
		384,
		132,
		240,
		360,
		432,
		144,
		280,
		408,
		480,
		168,
		308,
		448,
		532,
		180,
		338,
		504,
		588,
		196,
		364,
		546,
		650,
		224,
		416,
		600,
		700,
		224,
		442,
		644,
		750,
		252,
		476,
		690,
		816,
		270,
		504,
		750,
		900,
		300,
		560,
		810,
		960,
		312,
		588,
		870,
		1050,
		336,
		644,
		952,
		1110,
		360,
		700,
		1020,
		1200,
		390,
		728,
		1050,
		1260,
		420,
		784,
		1140,
		1350,
		450,
		812,
		1200,
		1440,
		480,
		868,
		1290,
		1530,
		510,
		924,
		1350,
		1620,
		540,
		980,
		1440,
		1710,
		570,
		1036,
		1530,
		1800,
		570,
		1064,
		1590,
		1890,
		600,
		1120,
		1680,
		1980,
		630,
		1204,
		1770,
		2100,
		660,
		1260,
		1860,
		2220,
		720,
		1316,
		1950,
		2310,
		750,
		1372,
		2040,
		2430
	];
	/**
	* Returns the number of error correction block that the QR Code should contain
	* for the specified version and error correction level.
	*
	* @param  {Number} version              QR Code version
	* @param  {Number} errorCorrectionLevel Error correction level
	* @return {Number}                      Number of error correction blocks
	*/
	exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
		switch (errorCorrectionLevel) {
			case ECLevel.L: return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
			case ECLevel.M: return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
			case ECLevel.Q: return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
			case ECLevel.H: return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
			default: return;
		}
	};
	/**
	* Returns the number of error correction codewords to use for the specified
	* version and error correction level.
	*
	* @param  {Number} version              QR Code version
	* @param  {Number} errorCorrectionLevel Error correction level
	* @return {Number}                      Number of error correction codewords
	*/
	exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
		switch (errorCorrectionLevel) {
			case ECLevel.L: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
			case ECLevel.M: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
			case ECLevel.Q: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
			case ECLevel.H: return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
			default: return;
		}
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = /* @__PURE__ */ __commonJSMin(((exports) => {
	var EXP_TABLE = /* @__PURE__ */ new Uint8Array(512);
	var LOG_TABLE = /* @__PURE__ */ new Uint8Array(256);
	(function initTables() {
		let x = 1;
		for (let i = 0; i < 255; i++) {
			EXP_TABLE[i] = x;
			LOG_TABLE[x] = i;
			x <<= 1;
			if (x & 256) x ^= 285;
		}
		for (let i = 255; i < 512; i++) EXP_TABLE[i] = EXP_TABLE[i - 255];
	})();
	/**
	* Returns log value of n inside Galois Field
	*
	* @param  {Number} n
	* @return {Number}
	*/
	exports.log = function log(n) {
		if (n < 1) throw new Error("log(" + n + ")");
		return LOG_TABLE[n];
	};
	/**
	* Returns anti-log value of n inside Galois Field
	*
	* @param  {Number} n
	* @return {Number}
	*/
	exports.exp = function exp(n) {
		return EXP_TABLE[n];
	};
	/**
	* Multiplies two number inside Galois Field
	*
	* @param  {Number} x
	* @param  {Number} y
	* @return {Number}
	*/
	exports.mul = function mul(x, y) {
		if (x === 0 || y === 0) return 0;
		return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = /* @__PURE__ */ __commonJSMin(((exports) => {
	var GF = require_galois_field();
	/**
	* Multiplies two polynomials inside Galois Field
	*
	* @param  {Uint8Array} p1 Polynomial
	* @param  {Uint8Array} p2 Polynomial
	* @return {Uint8Array}    Product of p1 and p2
	*/
	exports.mul = function mul(p1, p2) {
		const coeff = new Uint8Array(p1.length + p2.length - 1);
		for (let i = 0; i < p1.length; i++) for (let j = 0; j < p2.length; j++) coeff[i + j] ^= GF.mul(p1[i], p2[j]);
		return coeff;
	};
	/**
	* Calculate the remainder of polynomials division
	*
	* @param  {Uint8Array} divident Polynomial
	* @param  {Uint8Array} divisor  Polynomial
	* @return {Uint8Array}          Remainder
	*/
	exports.mod = function mod(divident, divisor) {
		let result = new Uint8Array(divident);
		while (result.length - divisor.length >= 0) {
			const coeff = result[0];
			for (let i = 0; i < divisor.length; i++) result[i] ^= GF.mul(divisor[i], coeff);
			let offset = 0;
			while (offset < result.length && result[offset] === 0) offset++;
			result = result.slice(offset);
		}
		return result;
	};
	/**
	* Generate an irreducible generator polynomial of specified degree
	* (used by Reed-Solomon encoder)
	*
	* @param  {Number} degree Degree of the generator polynomial
	* @return {Uint8Array}    Buffer containing polynomial coefficients
	*/
	exports.generateECPolynomial = function generateECPolynomial(degree) {
		let poly = new Uint8Array([1]);
		for (let i = 0; i < degree; i++) poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
		return poly;
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Polynomial = require_polynomial();
	function ReedSolomonEncoder(degree) {
		this.genPoly = void 0;
		this.degree = degree;
		if (this.degree) this.initialize(this.degree);
	}
	/**
	* Initialize the encoder.
	* The input param should correspond to the number of error correction codewords.
	*
	* @param  {Number} degree
	*/
	ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
		this.degree = degree;
		this.genPoly = Polynomial.generateECPolynomial(this.degree);
	};
	/**
	* Encodes a chunk of data
	*
	* @param  {Uint8Array} data Buffer containing input data
	* @return {Uint8Array}      Buffer containing encoded data
	*/
	ReedSolomonEncoder.prototype.encode = function encode(data) {
		if (!this.genPoly) throw new Error("Encoder not initialized");
		const paddedData = new Uint8Array(data.length + this.degree);
		paddedData.set(data);
		const remainder = Polynomial.mod(paddedData, this.genPoly);
		const start = this.degree - remainder.length;
		if (start > 0) {
			const buff = new Uint8Array(this.degree);
			buff.set(remainder, start);
			return buff;
		}
		return remainder;
	};
	module.exports = ReedSolomonEncoder;
}));
//#endregion
//#region node_modules/qrcode/lib/core/version-check.js
var require_version_check = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Check if QR Code version is valid
	*
	* @param  {Number}  version QR Code version
	* @return {Boolean}         true if valid version, false otherwise
	*/
	exports.isValid = function isValid(version) {
		return !isNaN(version) && version >= 1 && version <= 40;
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/regex.js
var require_regex = /* @__PURE__ */ __commonJSMin(((exports) => {
	var numeric = "[0-9]+";
	var alphanumeric = "[A-Z $%*+\\-./:]+";
	var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
	kanji = kanji.replace(/u/g, "\\u");
	var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
	exports.KANJI = new RegExp(kanji, "g");
	exports.BYTE_KANJI = /* @__PURE__ */ new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
	exports.BYTE = new RegExp(byte, "g");
	exports.NUMERIC = new RegExp(numeric, "g");
	exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
	var TEST_KANJI = new RegExp("^" + kanji + "$");
	var TEST_NUMERIC = /* @__PURE__ */ new RegExp("^[0-9]+$");
	var TEST_ALPHANUMERIC = /* @__PURE__ */ new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
	exports.testKanji = function testKanji(str) {
		return TEST_KANJI.test(str);
	};
	exports.testNumeric = function testNumeric(str) {
		return TEST_NUMERIC.test(str);
	};
	exports.testAlphanumeric = function testAlphanumeric(str) {
		return TEST_ALPHANUMERIC.test(str);
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/mode.js
var require_mode = /* @__PURE__ */ __commonJSMin(((exports) => {
	var VersionCheck = require_version_check();
	var Regex = require_regex();
	/**
	* Numeric mode encodes data from the decimal digit set (0 - 9)
	* (byte values 30HEX to 39HEX).
	* Normally, 3 data characters are represented by 10 bits.
	*
	* @type {Object}
	*/
	exports.NUMERIC = {
		id: "Numeric",
		bit: 1,
		ccBits: [
			10,
			12,
			14
		]
	};
	/**
	* Alphanumeric mode encodes data from a set of 45 characters,
	* i.e. 10 numeric digits (0 - 9),
	*      26 alphabetic characters (A - Z),
	*   and 9 symbols (SP, $, %, *, +, -, ., /, :).
	* Normally, two input characters are represented by 11 bits.
	*
	* @type {Object}
	*/
	exports.ALPHANUMERIC = {
		id: "Alphanumeric",
		bit: 2,
		ccBits: [
			9,
			11,
			13
		]
	};
	/**
	* In byte mode, data is encoded at 8 bits per character.
	*
	* @type {Object}
	*/
	exports.BYTE = {
		id: "Byte",
		bit: 4,
		ccBits: [
			8,
			16,
			16
		]
	};
	/**
	* The Kanji mode efficiently encodes Kanji characters in accordance with
	* the Shift JIS system based on JIS X 0208.
	* The Shift JIS values are shifted from the JIS X 0208 values.
	* JIS X 0208 gives details of the shift coded representation.
	* Each two-byte character value is compacted to a 13-bit binary codeword.
	*
	* @type {Object}
	*/
	exports.KANJI = {
		id: "Kanji",
		bit: 8,
		ccBits: [
			8,
			10,
			12
		]
	};
	/**
	* Mixed mode will contain a sequences of data in a combination of any of
	* the modes described above
	*
	* @type {Object}
	*/
	exports.MIXED = { bit: -1 };
	/**
	* Returns the number of bits needed to store the data length
	* according to QR Code specifications.
	*
	* @param  {Mode}   mode    Data mode
	* @param  {Number} version QR Code version
	* @return {Number}         Number of bits
	*/
	exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
		if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
		if (!VersionCheck.isValid(version)) throw new Error("Invalid version: " + version);
		if (version >= 1 && version < 10) return mode.ccBits[0];
		else if (version < 27) return mode.ccBits[1];
		return mode.ccBits[2];
	};
	/**
	* Returns the most efficient mode to store the specified data
	*
	* @param  {String} dataStr Input data string
	* @return {Mode}           Best mode
	*/
	exports.getBestModeForData = function getBestModeForData(dataStr) {
		if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
		else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
		else if (Regex.testKanji(dataStr)) return exports.KANJI;
		else return exports.BYTE;
	};
	/**
	* Return mode name as string
	*
	* @param {Mode} mode Mode object
	* @returns {String}  Mode name
	*/
	exports.toString = function toString(mode) {
		if (mode && mode.id) return mode.id;
		throw new Error("Invalid mode");
	};
	/**
	* Check if input param is a valid mode object
	*
	* @param   {Mode}    mode Mode object
	* @returns {Boolean} True if valid mode, false otherwise
	*/
	exports.isValid = function isValid(mode) {
		return mode && mode.bit && mode.ccBits;
	};
	/**
	* Get mode object from its name
	*
	* @param   {String} string Mode name
	* @returns {Mode}          Mode object
	*/
	function fromString(string) {
		if (typeof string !== "string") throw new Error("Param is not a string");
		switch (string.toLowerCase()) {
			case "numeric": return exports.NUMERIC;
			case "alphanumeric": return exports.ALPHANUMERIC;
			case "kanji": return exports.KANJI;
			case "byte": return exports.BYTE;
			default: throw new Error("Unknown mode: " + string);
		}
	}
	/**
	* Returns mode from a value.
	* If value is not a valid mode, returns defaultValue
	*
	* @param  {Mode|String} value        Encoding mode
	* @param  {Mode}        defaultValue Fallback value
	* @return {Mode}                     Encoding mode
	*/
	exports.from = function from(value, defaultValue) {
		if (exports.isValid(value)) return value;
		try {
			return fromString(value);
		} catch (e) {
			return defaultValue;
		}
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/version.js
var require_version = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Utils = require_utils$1();
	var ECCode = require_error_correction_code();
	var ECLevel = require_error_correction_level();
	var Mode = require_mode();
	var VersionCheck = require_version_check();
	var G18 = 7973;
	var G18_BCH = Utils.getBCHDigit(G18);
	function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
		for (let currentVersion = 1; currentVersion <= 40; currentVersion++) if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) return currentVersion;
	}
	function getReservedBitsCount(mode, version) {
		return Mode.getCharCountIndicator(mode, version) + 4;
	}
	function getTotalBitsFromDataArray(segments, version) {
		let totalBits = 0;
		segments.forEach(function(data) {
			const reservedBits = getReservedBitsCount(data.mode, version);
			totalBits += reservedBits + data.getBitsLength();
		});
		return totalBits;
	}
	function getBestVersionForMixedData(segments, errorCorrectionLevel) {
		for (let currentVersion = 1; currentVersion <= 40; currentVersion++) if (getTotalBitsFromDataArray(segments, currentVersion) <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) return currentVersion;
	}
	/**
	* Returns version number from a value.
	* If value is not a valid version, returns defaultValue
	*
	* @param  {Number|String} value        QR Code version
	* @param  {Number}        defaultValue Fallback value
	* @return {Number}                     QR Code version number
	*/
	exports.from = function from(value, defaultValue) {
		if (VersionCheck.isValid(value)) return parseInt(value, 10);
		return defaultValue;
	};
	/**
	* Returns how much data can be stored with the specified QR code version
	* and error correction level
	*
	* @param  {Number} version              QR Code version (1-40)
	* @param  {Number} errorCorrectionLevel Error correction level
	* @param  {Mode}   mode                 Data mode
	* @return {Number}                      Quantity of storable data
	*/
	exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
		if (!VersionCheck.isValid(version)) throw new Error("Invalid QR Code version");
		if (typeof mode === "undefined") mode = Mode.BYTE;
		const dataTotalCodewordsBits = (Utils.getSymbolTotalCodewords(version) - ECCode.getTotalCodewordsCount(version, errorCorrectionLevel)) * 8;
		if (mode === Mode.MIXED) return dataTotalCodewordsBits;
		const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
		switch (mode) {
			case Mode.NUMERIC: return Math.floor(usableBits / 10 * 3);
			case Mode.ALPHANUMERIC: return Math.floor(usableBits / 11 * 2);
			case Mode.KANJI: return Math.floor(usableBits / 13);
			case Mode.BYTE:
			default: return Math.floor(usableBits / 8);
		}
	};
	/**
	* Returns the minimum version needed to contain the amount of data
	*
	* @param  {Segment} data                    Segment of data
	* @param  {Number} [errorCorrectionLevel=H] Error correction level
	* @param  {Mode} mode                       Data mode
	* @return {Number}                          QR Code version
	*/
	exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
		let seg;
		const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
		if (Array.isArray(data)) {
			if (data.length > 1) return getBestVersionForMixedData(data, ecl);
			if (data.length === 0) return 1;
			seg = data[0];
		} else seg = data;
		return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
	};
	/**
	* Returns version information with relative error correction bits
	*
	* The version information is included in QR Code symbols of version 7 or larger.
	* It consists of an 18-bit sequence containing 6 data bits,
	* with 12 error correction bits calculated using the (18, 6) Golay code.
	*
	* @param  {Number} version QR Code version
	* @return {Number}         Encoded version info bits
	*/
	exports.getEncodedBits = function getEncodedBits(version) {
		if (!VersionCheck.isValid(version) || version < 7) throw new Error("Invalid QR Code version");
		let d = version << 12;
		while (Utils.getBCHDigit(d) - G18_BCH >= 0) d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
		return version << 12 | d;
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/format-info.js
var require_format_info = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Utils = require_utils$1();
	var G15 = 1335;
	var G15_MASK = 21522;
	var G15_BCH = Utils.getBCHDigit(G15);
	/**
	* Returns format information with relative error correction bits
	*
	* The format information is a 15-bit sequence containing 5 data bits,
	* with 10 error correction bits calculated using the (15, 5) BCH code.
	*
	* @param  {Number} errorCorrectionLevel Error correction level
	* @param  {Number} mask                 Mask pattern
	* @return {Number}                      Encoded format information bits
	*/
	exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
		const data = errorCorrectionLevel.bit << 3 | mask;
		let d = data << 10;
		while (Utils.getBCHDigit(d) - G15_BCH >= 0) d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
		return (data << 10 | d) ^ G15_MASK;
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Mode = require_mode();
	function NumericData(data) {
		this.mode = Mode.NUMERIC;
		this.data = data.toString();
	}
	NumericData.getBitsLength = function getBitsLength(length) {
		return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
	};
	NumericData.prototype.getLength = function getLength() {
		return this.data.length;
	};
	NumericData.prototype.getBitsLength = function getBitsLength() {
		return NumericData.getBitsLength(this.data.length);
	};
	NumericData.prototype.write = function write(bitBuffer) {
		let i, group, value;
		for (i = 0; i + 3 <= this.data.length; i += 3) {
			group = this.data.substr(i, 3);
			value = parseInt(group, 10);
			bitBuffer.put(value, 10);
		}
		const remainingNum = this.data.length - i;
		if (remainingNum > 0) {
			group = this.data.substr(i);
			value = parseInt(group, 10);
			bitBuffer.put(value, remainingNum * 3 + 1);
		}
	};
	module.exports = NumericData;
}));
//#endregion
//#region node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Mode = require_mode();
	/**
	* Array of characters available in alphanumeric mode
	*
	* As per QR Code specification, to each character
	* is assigned a value from 0 to 44 which in this case coincides
	* with the array index
	*
	* @type {Array}
	*/
	var ALPHA_NUM_CHARS = [
		"0",
		"1",
		"2",
		"3",
		"4",
		"5",
		"6",
		"7",
		"8",
		"9",
		"A",
		"B",
		"C",
		"D",
		"E",
		"F",
		"G",
		"H",
		"I",
		"J",
		"K",
		"L",
		"M",
		"N",
		"O",
		"P",
		"Q",
		"R",
		"S",
		"T",
		"U",
		"V",
		"W",
		"X",
		"Y",
		"Z",
		" ",
		"$",
		"%",
		"*",
		"+",
		"-",
		".",
		"/",
		":"
	];
	function AlphanumericData(data) {
		this.mode = Mode.ALPHANUMERIC;
		this.data = data;
	}
	AlphanumericData.getBitsLength = function getBitsLength(length) {
		return 11 * Math.floor(length / 2) + 6 * (length % 2);
	};
	AlphanumericData.prototype.getLength = function getLength() {
		return this.data.length;
	};
	AlphanumericData.prototype.getBitsLength = function getBitsLength() {
		return AlphanumericData.getBitsLength(this.data.length);
	};
	AlphanumericData.prototype.write = function write(bitBuffer) {
		let i = 0;
		for (; i + 2 <= this.data.length; i += 2) {
			let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
			value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
			bitBuffer.put(value, 11);
		}
		if (this.data.length % 2) bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
	};
	module.exports = AlphanumericData;
}));
//#endregion
//#region node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Mode = require_mode();
	function ByteData(data) {
		this.mode = Mode.BYTE;
		if (typeof data === "string") this.data = new TextEncoder().encode(data);
		else this.data = new Uint8Array(data);
	}
	ByteData.getBitsLength = function getBitsLength(length) {
		return length * 8;
	};
	ByteData.prototype.getLength = function getLength() {
		return this.data.length;
	};
	ByteData.prototype.getBitsLength = function getBitsLength() {
		return ByteData.getBitsLength(this.data.length);
	};
	ByteData.prototype.write = function(bitBuffer) {
		for (let i = 0, l = this.data.length; i < l; i++) bitBuffer.put(this.data[i], 8);
	};
	module.exports = ByteData;
}));
//#endregion
//#region node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Mode = require_mode();
	var Utils = require_utils$1();
	function KanjiData(data) {
		this.mode = Mode.KANJI;
		this.data = data;
	}
	KanjiData.getBitsLength = function getBitsLength(length) {
		return length * 13;
	};
	KanjiData.prototype.getLength = function getLength() {
		return this.data.length;
	};
	KanjiData.prototype.getBitsLength = function getBitsLength() {
		return KanjiData.getBitsLength(this.data.length);
	};
	KanjiData.prototype.write = function(bitBuffer) {
		let i = 0;
		for (; i < this.data.length; i++) {
			let value = Utils.toSJIS(this.data[i]);
			if (value >= 33088 && value <= 40956) value -= 33088;
			else if (value >= 57408 && value <= 60351) value -= 49472;
			else throw new Error("Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8");
			value = (value >>> 8 & 255) * 192 + (value & 255);
			bitBuffer.put(value, 13);
		}
	};
	module.exports = KanjiData;
}));
//#endregion
//#region node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/******************************************************************************
	* Created 2008-08-19.
	*
	* Dijkstra path-finding functions. Adapted from the Dijkstar Python project.
	*
	* Copyright (C) 2008
	*   Wyatt Baldwin <self@wyattbaldwin.com>
	*   All rights reserved
	*
	* Licensed under the MIT license.
	*
	*   http://www.opensource.org/licenses/mit-license.php
	*
	* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
	* THE SOFTWARE.
	*****************************************************************************/
	var dijkstra = {
		single_source_shortest_paths: function(graph, s, d) {
			var predecessors = {};
			var costs = {};
			costs[s] = 0;
			var open = dijkstra.PriorityQueue.make();
			open.push(s, 0);
			var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
			while (!open.empty()) {
				closest = open.pop();
				u = closest.value;
				cost_of_s_to_u = closest.cost;
				adjacent_nodes = graph[u] || {};
				for (v in adjacent_nodes) if (adjacent_nodes.hasOwnProperty(v)) {
					cost_of_e = adjacent_nodes[v];
					cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
					cost_of_s_to_v = costs[v];
					first_visit = typeof costs[v] === "undefined";
					if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
						costs[v] = cost_of_s_to_u_plus_cost_of_e;
						open.push(v, cost_of_s_to_u_plus_cost_of_e);
						predecessors[v] = u;
					}
				}
			}
			if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
				var msg = [
					"Could not find a path from ",
					s,
					" to ",
					d,
					"."
				].join("");
				throw new Error(msg);
			}
			return predecessors;
		},
		extract_shortest_path_from_predecessor_list: function(predecessors, d) {
			var nodes = [];
			var u = d;
			while (u) {
				nodes.push(u);
				predecessors[u];
				u = predecessors[u];
			}
			nodes.reverse();
			return nodes;
		},
		find_path: function(graph, s, d) {
			var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
			return dijkstra.extract_shortest_path_from_predecessor_list(predecessors, d);
		},
		/**
		* A very naive priority queue implementation.
		*/
		PriorityQueue: {
			make: function(opts) {
				var T = dijkstra.PriorityQueue, t = {}, key;
				opts = opts || {};
				for (key in T) if (T.hasOwnProperty(key)) t[key] = T[key];
				t.queue = [];
				t.sorter = opts.sorter || T.default_sorter;
				return t;
			},
			default_sorter: function(a, b) {
				return a.cost - b.cost;
			},
			/**
			* Add a new item to the queue and ensure the highest priority element
			* is at the front of the queue.
			*/
			push: function(value, cost) {
				var item = {
					value,
					cost
				};
				this.queue.push(item);
				this.queue.sort(this.sorter);
			},
			/**
			* Return the highest priority element in the queue.
			*/
			pop: function() {
				return this.queue.shift();
			},
			empty: function() {
				return this.queue.length === 0;
			}
		}
	};
	if (typeof module !== "undefined") module.exports = dijkstra;
}));
//#endregion
//#region node_modules/qrcode/lib/core/segments.js
var require_segments = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Mode = require_mode();
	var NumericData = require_numeric_data();
	var AlphanumericData = require_alphanumeric_data();
	var ByteData = require_byte_data();
	var KanjiData = require_kanji_data();
	var Regex = require_regex();
	var Utils = require_utils$1();
	var dijkstra = require_dijkstra();
	/**
	* Returns UTF8 byte length
	*
	* @param  {String} str Input string
	* @return {Number}     Number of byte
	*/
	function getStringByteLength(str) {
		return unescape(encodeURIComponent(str)).length;
	}
	/**
	* Get a list of segments of the specified mode
	* from a string
	*
	* @param  {Mode}   mode Segment mode
	* @param  {String} str  String to process
	* @return {Array}       Array of object with segments data
	*/
	function getSegments(regex, mode, str) {
		const segments = [];
		let result;
		while ((result = regex.exec(str)) !== null) segments.push({
			data: result[0],
			index: result.index,
			mode,
			length: result[0].length
		});
		return segments;
	}
	/**
	* Extracts a series of segments with the appropriate
	* modes from a string
	*
	* @param  {String} dataStr Input string
	* @return {Array}          Array of object with segments data
	*/
	function getSegmentsFromString(dataStr) {
		const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
		const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
		let byteSegs;
		let kanjiSegs;
		if (Utils.isKanjiModeEnabled()) {
			byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
			kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
		} else {
			byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
			kanjiSegs = [];
		}
		return numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs).sort(function(s1, s2) {
			return s1.index - s2.index;
		}).map(function(obj) {
			return {
				data: obj.data,
				mode: obj.mode,
				length: obj.length
			};
		});
	}
	/**
	* Returns how many bits are needed to encode a string of
	* specified length with the specified mode
	*
	* @param  {Number} length String length
	* @param  {Mode} mode     Segment mode
	* @return {Number}        Bit length
	*/
	function getSegmentBitsLength(length, mode) {
		switch (mode) {
			case Mode.NUMERIC: return NumericData.getBitsLength(length);
			case Mode.ALPHANUMERIC: return AlphanumericData.getBitsLength(length);
			case Mode.KANJI: return KanjiData.getBitsLength(length);
			case Mode.BYTE: return ByteData.getBitsLength(length);
		}
	}
	/**
	* Merges adjacent segments which have the same mode
	*
	* @param  {Array} segs Array of object with segments data
	* @return {Array}      Array of object with segments data
	*/
	function mergeSegments(segs) {
		return segs.reduce(function(acc, curr) {
			const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
			if (prevSeg && prevSeg.mode === curr.mode) {
				acc[acc.length - 1].data += curr.data;
				return acc;
			}
			acc.push(curr);
			return acc;
		}, []);
	}
	/**
	* Generates a list of all possible nodes combination which
	* will be used to build a segments graph.
	*
	* Nodes are divided by groups. Each group will contain a list of all the modes
	* in which is possible to encode the given text.
	*
	* For example the text '12345' can be encoded as Numeric, Alphanumeric or Byte.
	* The group for '12345' will contain then 3 objects, one for each
	* possible encoding mode.
	*
	* Each node represents a possible segment.
	*
	* @param  {Array} segs Array of object with segments data
	* @return {Array}      Array of object with segments data
	*/
	function buildNodes(segs) {
		const nodes = [];
		for (let i = 0; i < segs.length; i++) {
			const seg = segs[i];
			switch (seg.mode) {
				case Mode.NUMERIC:
					nodes.push([
						seg,
						{
							data: seg.data,
							mode: Mode.ALPHANUMERIC,
							length: seg.length
						},
						{
							data: seg.data,
							mode: Mode.BYTE,
							length: seg.length
						}
					]);
					break;
				case Mode.ALPHANUMERIC:
					nodes.push([seg, {
						data: seg.data,
						mode: Mode.BYTE,
						length: seg.length
					}]);
					break;
				case Mode.KANJI:
					nodes.push([seg, {
						data: seg.data,
						mode: Mode.BYTE,
						length: getStringByteLength(seg.data)
					}]);
					break;
				case Mode.BYTE: nodes.push([{
					data: seg.data,
					mode: Mode.BYTE,
					length: getStringByteLength(seg.data)
				}]);
			}
		}
		return nodes;
	}
	/**
	* Builds a graph from a list of nodes.
	* All segments in each node group will be connected with all the segments of
	* the next group and so on.
	*
	* At each connection will be assigned a weight depending on the
	* segment's byte length.
	*
	* @param  {Array} nodes    Array of object with segments data
	* @param  {Number} version QR Code version
	* @return {Object}         Graph of all possible segments
	*/
	function buildGraph(nodes, version) {
		const table = {};
		const graph = { start: {} };
		let prevNodeIds = ["start"];
		for (let i = 0; i < nodes.length; i++) {
			const nodeGroup = nodes[i];
			const currentNodeIds = [];
			for (let j = 0; j < nodeGroup.length; j++) {
				const node = nodeGroup[j];
				const key = "" + i + j;
				currentNodeIds.push(key);
				table[key] = {
					node,
					lastCount: 0
				};
				graph[key] = {};
				for (let n = 0; n < prevNodeIds.length; n++) {
					const prevNodeId = prevNodeIds[n];
					if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
						graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
						table[prevNodeId].lastCount += node.length;
					} else {
						if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
						graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
					}
				}
			}
			prevNodeIds = currentNodeIds;
		}
		for (let n = 0; n < prevNodeIds.length; n++) graph[prevNodeIds[n]].end = 0;
		return {
			map: graph,
			table
		};
	}
	/**
	* Builds a segment from a specified data and mode.
	* If a mode is not specified, the more suitable will be used.
	*
	* @param  {String} data             Input data
	* @param  {Mode | String} modesHint Data mode
	* @return {Segment}                 Segment
	*/
	function buildSingleSegment(data, modesHint) {
		let mode;
		const bestMode = Mode.getBestModeForData(data);
		mode = Mode.from(modesHint, bestMode);
		if (mode !== Mode.BYTE && mode.bit < bestMode.bit) throw new Error("\"" + data + "\" cannot be encoded with mode " + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
		if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) mode = Mode.BYTE;
		switch (mode) {
			case Mode.NUMERIC: return new NumericData(data);
			case Mode.ALPHANUMERIC: return new AlphanumericData(data);
			case Mode.KANJI: return new KanjiData(data);
			case Mode.BYTE: return new ByteData(data);
		}
	}
	/**
	* Builds a list of segments from an array.
	* Array can contain Strings or Objects with segment's info.
	*
	* For each item which is a string, will be generated a segment with the given
	* string and the more appropriate encoding mode.
	*
	* For each item which is an object, will be generated a segment with the given
	* data and mode.
	* Objects must contain at least the property "data".
	* If property "mode" is not present, the more suitable mode will be used.
	*
	* @param  {Array} array Array of objects with segments data
	* @return {Array}       Array of Segments
	*/
	exports.fromArray = function fromArray(array) {
		return array.reduce(function(acc, seg) {
			if (typeof seg === "string") acc.push(buildSingleSegment(seg, null));
			else if (seg.data) acc.push(buildSingleSegment(seg.data, seg.mode));
			return acc;
		}, []);
	};
	/**
	* Builds an optimized sequence of segments from a string,
	* which will produce the shortest possible bitstream.
	*
	* @param  {String} data    Input string
	* @param  {Number} version QR Code version
	* @return {Array}          Array of segments
	*/
	exports.fromString = function fromString(data, version) {
		const graph = buildGraph(buildNodes(getSegmentsFromString(data, Utils.isKanjiModeEnabled())), version);
		const path = dijkstra.find_path(graph.map, "start", "end");
		const optimizedSegs = [];
		for (let i = 1; i < path.length - 1; i++) optimizedSegs.push(graph.table[path[i]].node);
		return exports.fromArray(mergeSegments(optimizedSegs));
	};
	/**
	* Splits a string in various segments with the modes which
	* best represent their content.
	* The produced segments are far from being optimized.
	* The output of this function is only used to estimate a QR Code version
	* which may contain the data.
	*
	* @param  {string} data Input string
	* @return {Array}       Array of segments
	*/
	exports.rawSplit = function rawSplit(data) {
		return exports.fromArray(getSegmentsFromString(data, Utils.isKanjiModeEnabled()));
	};
}));
//#endregion
//#region node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Utils = require_utils$1();
	var ECLevel = require_error_correction_level();
	var BitBuffer = require_bit_buffer();
	var BitMatrix = require_bit_matrix();
	var AlignmentPattern = require_alignment_pattern();
	var FinderPattern = require_finder_pattern();
	var MaskPattern = require_mask_pattern();
	var ECCode = require_error_correction_code();
	var ReedSolomonEncoder = require_reed_solomon_encoder();
	var Version = require_version();
	var FormatInfo = require_format_info();
	var Mode = require_mode();
	var Segments = require_segments();
	/**
	* QRCode for JavaScript
	*
	* modified by Ryan Day for nodejs support
	* Copyright (c) 2011 Ryan Day
	*
	* Licensed under the MIT license:
	*   http://www.opensource.org/licenses/mit-license.php
	*
	//---------------------------------------------------------------------
	// QRCode for JavaScript
	//
	// Copyright (c) 2009 Kazuhiko Arase
	//
	// URL: http://www.d-project.com/
	//
	// Licensed under the MIT license:
	//   http://www.opensource.org/licenses/mit-license.php
	//
	// The word "QR Code" is registered trademark of
	// DENSO WAVE INCORPORATED
	//   http://www.denso-wave.com/qrcode/faqpatent-e.html
	//
	//---------------------------------------------------------------------
	*/
	/**
	* Add finder patterns bits to matrix
	*
	* @param  {BitMatrix} matrix  Modules matrix
	* @param  {Number}    version QR Code version
	*/
	function setupFinderPattern(matrix, version) {
		const size = matrix.size;
		const pos = FinderPattern.getPositions(version);
		for (let i = 0; i < pos.length; i++) {
			const row = pos[i][0];
			const col = pos[i][1];
			for (let r = -1; r <= 7; r++) {
				if (row + r <= -1 || size <= row + r) continue;
				for (let c = -1; c <= 7; c++) {
					if (col + c <= -1 || size <= col + c) continue;
					if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) matrix.set(row + r, col + c, true, true);
					else matrix.set(row + r, col + c, false, true);
				}
			}
		}
	}
	/**
	* Add timing pattern bits to matrix
	*
	* Note: this function must be called before {@link setupAlignmentPattern}
	*
	* @param  {BitMatrix} matrix Modules matrix
	*/
	function setupTimingPattern(matrix) {
		const size = matrix.size;
		for (let r = 8; r < size - 8; r++) {
			const value = r % 2 === 0;
			matrix.set(r, 6, value, true);
			matrix.set(6, r, value, true);
		}
	}
	/**
	* Add alignment patterns bits to matrix
	*
	* Note: this function must be called after {@link setupTimingPattern}
	*
	* @param  {BitMatrix} matrix  Modules matrix
	* @param  {Number}    version QR Code version
	*/
	function setupAlignmentPattern(matrix, version) {
		const pos = AlignmentPattern.getPositions(version);
		for (let i = 0; i < pos.length; i++) {
			const row = pos[i][0];
			const col = pos[i][1];
			for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) matrix.set(row + r, col + c, true, true);
			else matrix.set(row + r, col + c, false, true);
		}
	}
	/**
	* Add version info bits to matrix
	*
	* @param  {BitMatrix} matrix  Modules matrix
	* @param  {Number}    version QR Code version
	*/
	function setupVersionInfo(matrix, version) {
		const size = matrix.size;
		const bits = Version.getEncodedBits(version);
		let row, col, mod;
		for (let i = 0; i < 18; i++) {
			row = Math.floor(i / 3);
			col = i % 3 + size - 8 - 3;
			mod = (bits >> i & 1) === 1;
			matrix.set(row, col, mod, true);
			matrix.set(col, row, mod, true);
		}
	}
	/**
	* Add format info bits to matrix
	*
	* @param  {BitMatrix} matrix               Modules matrix
	* @param  {ErrorCorrectionLevel}    errorCorrectionLevel Error correction level
	* @param  {Number}    maskPattern          Mask pattern reference value
	*/
	function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
		const size = matrix.size;
		const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
		let i, mod;
		for (i = 0; i < 15; i++) {
			mod = (bits >> i & 1) === 1;
			if (i < 6) matrix.set(i, 8, mod, true);
			else if (i < 8) matrix.set(i + 1, 8, mod, true);
			else matrix.set(size - 15 + i, 8, mod, true);
			if (i < 8) matrix.set(8, size - i - 1, mod, true);
			else if (i < 9) matrix.set(8, 15 - i - 1 + 1, mod, true);
			else matrix.set(8, 15 - i - 1, mod, true);
		}
		matrix.set(size - 8, 8, 1, true);
	}
	/**
	* Add encoded data bits to matrix
	*
	* @param  {BitMatrix}  matrix Modules matrix
	* @param  {Uint8Array} data   Data codewords
	*/
	function setupData(matrix, data) {
		const size = matrix.size;
		let inc = -1;
		let row = size - 1;
		let bitIndex = 7;
		let byteIndex = 0;
		for (let col = size - 1; col > 0; col -= 2) {
			if (col === 6) col--;
			while (true) {
				for (let c = 0; c < 2; c++) if (!matrix.isReserved(row, col - c)) {
					let dark = false;
					if (byteIndex < data.length) dark = (data[byteIndex] >>> bitIndex & 1) === 1;
					matrix.set(row, col - c, dark);
					bitIndex--;
					if (bitIndex === -1) {
						byteIndex++;
						bitIndex = 7;
					}
				}
				row += inc;
				if (row < 0 || size <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
	}
	/**
	* Create encoded codewords from data input
	*
	* @param  {Number}   version              QR Code version
	* @param  {ErrorCorrectionLevel}   errorCorrectionLevel Error correction level
	* @param  {ByteData} data                 Data input
	* @return {Uint8Array}                    Buffer containing encoded codewords
	*/
	function createData(version, errorCorrectionLevel, segments) {
		const buffer = new BitBuffer();
		segments.forEach(function(data) {
			buffer.put(data.mode.bit, 4);
			buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
			data.write(buffer);
		});
		const dataTotalCodewordsBits = (Utils.getSymbolTotalCodewords(version) - ECCode.getTotalCodewordsCount(version, errorCorrectionLevel)) * 8;
		if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) buffer.put(0, 4);
		while (buffer.getLengthInBits() % 8 !== 0) buffer.putBit(0);
		const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
		for (let i = 0; i < remainingByte; i++) buffer.put(i % 2 ? 17 : 236, 8);
		return createCodewords(buffer, version, errorCorrectionLevel);
	}
	/**
	* Encode input data with Reed-Solomon and return codewords with
	* relative error correction bits
	*
	* @param  {BitBuffer} bitBuffer            Data to encode
	* @param  {Number}    version              QR Code version
	* @param  {ErrorCorrectionLevel} errorCorrectionLevel Error correction level
	* @return {Uint8Array}                     Buffer containing encoded codewords
	*/
	function createCodewords(bitBuffer, version, errorCorrectionLevel) {
		const totalCodewords = Utils.getSymbolTotalCodewords(version);
		const dataTotalCodewords = totalCodewords - ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
		const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
		const blocksInGroup1 = ecTotalBlocks - totalCodewords % ecTotalBlocks;
		const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
		const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
		const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
		const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
		const rs = new ReedSolomonEncoder(ecCount);
		let offset = 0;
		const dcData = new Array(ecTotalBlocks);
		const ecData = new Array(ecTotalBlocks);
		let maxDataSize = 0;
		const buffer = new Uint8Array(bitBuffer.buffer);
		for (let b = 0; b < ecTotalBlocks; b++) {
			const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
			dcData[b] = buffer.slice(offset, offset + dataSize);
			ecData[b] = rs.encode(dcData[b]);
			offset += dataSize;
			maxDataSize = Math.max(maxDataSize, dataSize);
		}
		const data = new Uint8Array(totalCodewords);
		let index = 0;
		let i, r;
		for (i = 0; i < maxDataSize; i++) for (r = 0; r < ecTotalBlocks; r++) if (i < dcData[r].length) data[index++] = dcData[r][i];
		for (i = 0; i < ecCount; i++) for (r = 0; r < ecTotalBlocks; r++) data[index++] = ecData[r][i];
		return data;
	}
	/**
	* Build QR Code symbol
	*
	* @param  {String} data                 Input string
	* @param  {Number} version              QR Code version
	* @param  {ErrorCorretionLevel} errorCorrectionLevel Error level
	* @param  {MaskPattern} maskPattern     Mask pattern
	* @return {Object}                      Object containing symbol data
	*/
	function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
		let segments;
		if (Array.isArray(data)) segments = Segments.fromArray(data);
		else if (typeof data === "string") {
			let estimatedVersion = version;
			if (!estimatedVersion) {
				const rawSegments = Segments.rawSplit(data);
				estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
			}
			segments = Segments.fromString(data, estimatedVersion || 40);
		} else throw new Error("Invalid data");
		const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
		if (!bestVersion) throw new Error("The amount of data is too big to be stored in a QR Code");
		if (!version) version = bestVersion;
		else if (version < bestVersion) throw new Error("\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n");
		const dataBits = createData(version, errorCorrectionLevel, segments);
		const modules = new BitMatrix(Utils.getSymbolSize(version));
		setupFinderPattern(modules, version);
		setupTimingPattern(modules);
		setupAlignmentPattern(modules, version);
		setupFormatInfo(modules, errorCorrectionLevel, 0);
		if (version >= 7) setupVersionInfo(modules, version);
		setupData(modules, dataBits);
		if (isNaN(maskPattern)) maskPattern = MaskPattern.getBestMask(modules, setupFormatInfo.bind(null, modules, errorCorrectionLevel));
		MaskPattern.applyMask(maskPattern, modules);
		setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
		return {
			modules,
			version,
			errorCorrectionLevel,
			maskPattern,
			segments
		};
	}
	/**
	* QR Code
	*
	* @param {String | Array} data                 Input data
	* @param {Object} options                      Optional configurations
	* @param {Number} options.version              QR Code version
	* @param {String} options.errorCorrectionLevel Error correction level
	* @param {Function} options.toSJISFunc         Helper func to convert utf8 to sjis
	*/
	exports.create = function create(data, options) {
		if (typeof data === "undefined" || data === "") throw new Error("No input text");
		let errorCorrectionLevel = ECLevel.M;
		let version;
		let mask;
		if (typeof options !== "undefined") {
			errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
			version = Version.from(options.version);
			mask = MaskPattern.from(options.maskPattern);
			if (options.toSJISFunc) Utils.setToSJISFunction(options.toSJISFunc);
		}
		return createSymbol(data, version, errorCorrectionLevel, mask);
	};
}));
//#endregion
//#region node_modules/qrcode/lib/renderer/utils.js
var require_utils = /* @__PURE__ */ __commonJSMin(((exports) => {
	function hex2rgba(hex) {
		if (typeof hex === "number") hex = hex.toString();
		if (typeof hex !== "string") throw new Error("Color should be defined as hex string");
		let hexCode = hex.slice().replace("#", "").split("");
		if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) throw new Error("Invalid hex color: " + hex);
		if (hexCode.length === 3 || hexCode.length === 4) hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
			return [c, c];
		}));
		if (hexCode.length === 6) hexCode.push("F", "F");
		const hexValue = parseInt(hexCode.join(""), 16);
		return {
			r: hexValue >> 24 & 255,
			g: hexValue >> 16 & 255,
			b: hexValue >> 8 & 255,
			a: hexValue & 255,
			hex: "#" + hexCode.slice(0, 6).join("")
		};
	}
	exports.getOptions = function getOptions(options) {
		if (!options) options = {};
		if (!options.color) options.color = {};
		const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
		const width = options.width && options.width >= 21 ? options.width : void 0;
		const scale = options.scale || 4;
		return {
			width,
			scale: width ? 4 : scale,
			margin,
			color: {
				dark: hex2rgba(options.color.dark || "#000000ff"),
				light: hex2rgba(options.color.light || "#ffffffff")
			},
			type: options.type,
			rendererOpts: options.rendererOpts || {}
		};
	};
	exports.getScale = function getScale(qrSize, opts) {
		return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
	};
	exports.getImageWidth = function getImageWidth(qrSize, opts) {
		const scale = exports.getScale(qrSize, opts);
		return Math.floor((qrSize + opts.margin * 2) * scale);
	};
	exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
		const size = qr.modules.size;
		const data = qr.modules.data;
		const scale = exports.getScale(size, opts);
		const symbolSize = Math.floor((size + opts.margin * 2) * scale);
		const scaledMargin = opts.margin * scale;
		const palette = [opts.color.light, opts.color.dark];
		for (let i = 0; i < symbolSize; i++) for (let j = 0; j < symbolSize; j++) {
			let posDst = (i * symbolSize + j) * 4;
			let pxColor = opts.color.light;
			if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
				const iSrc = Math.floor((i - scaledMargin) / scale);
				const jSrc = Math.floor((j - scaledMargin) / scale);
				pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
			}
			imgData[posDst++] = pxColor.r;
			imgData[posDst++] = pxColor.g;
			imgData[posDst++] = pxColor.b;
			imgData[posDst] = pxColor.a;
		}
	};
}));
//#endregion
//#region node_modules/qrcode/lib/renderer/canvas.js
var require_canvas = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Utils = require_utils();
	function clearCanvas(ctx, canvas, size) {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		if (!canvas.style) canvas.style = {};
		canvas.height = size;
		canvas.width = size;
		canvas.style.height = size + "px";
		canvas.style.width = size + "px";
	}
	function getCanvasElement() {
		try {
			return document.createElement("canvas");
		} catch (e) {
			throw new Error("You need to specify a canvas element");
		}
	}
	exports.render = function render(qrData, canvas, options) {
		let opts = options;
		let canvasEl = canvas;
		if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
			opts = canvas;
			canvas = void 0;
		}
		if (!canvas) canvasEl = getCanvasElement();
		opts = Utils.getOptions(opts);
		const size = Utils.getImageWidth(qrData.modules.size, opts);
		const ctx = canvasEl.getContext("2d");
		const image = ctx.createImageData(size, size);
		Utils.qrToImageData(image.data, qrData, opts);
		clearCanvas(ctx, canvasEl, size);
		ctx.putImageData(image, 0, 0);
		return canvasEl;
	};
	exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
		let opts = options;
		if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
			opts = canvas;
			canvas = void 0;
		}
		if (!opts) opts = {};
		const canvasEl = exports.render(qrData, canvas, opts);
		const type = opts.type || "image/png";
		const rendererOpts = opts.rendererOpts || {};
		return canvasEl.toDataURL(type, rendererOpts.quality);
	};
}));
//#endregion
//#region node_modules/qrcode/lib/renderer/svg-tag.js
var require_svg_tag = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Utils = require_utils();
	function getColorAttrib(color, attrib) {
		const alpha = color.a / 255;
		const str = attrib + "=\"" + color.hex + "\"";
		return alpha < 1 ? str + " " + attrib + "-opacity=\"" + alpha.toFixed(2).slice(1) + "\"" : str;
	}
	function svgCmd(cmd, x, y) {
		let str = cmd + x;
		if (typeof y !== "undefined") str += " " + y;
		return str;
	}
	function qrToPath(data, size, margin) {
		let path = "";
		let moveBy = 0;
		let newRow = false;
		let lineLength = 0;
		for (let i = 0; i < data.length; i++) {
			const col = Math.floor(i % size);
			const row = Math.floor(i / size);
			if (!col && !newRow) newRow = true;
			if (data[i]) {
				lineLength++;
				if (!(i > 0 && col > 0 && data[i - 1])) {
					path += newRow ? svgCmd("M", col + margin, .5 + row + margin) : svgCmd("m", moveBy, 0);
					moveBy = 0;
					newRow = false;
				}
				if (!(col + 1 < size && data[i + 1])) {
					path += svgCmd("h", lineLength);
					lineLength = 0;
				}
			} else moveBy++;
		}
		return path;
	}
	exports.render = function render(qrData, options, cb) {
		const opts = Utils.getOptions(options);
		const size = qrData.modules.size;
		const data = qrData.modules.data;
		const qrcodesize = size + opts.margin * 2;
		const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + " d=\"M0 0h" + qrcodesize + "v" + qrcodesize + "H0z\"/>";
		const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + " d=\"" + qrToPath(data, size, opts.margin) + "\"/>";
		const viewBox = "viewBox=\"0 0 " + qrcodesize + " " + qrcodesize + "\"";
		const svgTag = "<svg xmlns=\"http://www.w3.org/2000/svg\" " + (!opts.width ? "" : "width=\"" + opts.width + "\" height=\"" + opts.width + "\" ") + viewBox + " shape-rendering=\"crispEdges\">" + bg + path + "</svg>\n";
		if (typeof cb === "function") cb(null, svgTag);
		return svgTag;
	};
}));
//#endregion
//#region src/components/MemberQRModal.tsx
var import_browser = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports) => {
	var canPromise = require_can_promise();
	var QRCode = require_qrcode();
	var CanvasRenderer = require_canvas();
	var SvgRenderer = require_svg_tag();
	function renderCanvas(renderFunc, canvas, text, opts, cb) {
		const args = [].slice.call(arguments, 1);
		const argsNum = args.length;
		const isLastArgCb = typeof args[argsNum - 1] === "function";
		if (!isLastArgCb && !canPromise()) throw new Error("Callback required as last argument");
		if (isLastArgCb) {
			if (argsNum < 2) throw new Error("Too few arguments provided");
			if (argsNum === 2) {
				cb = text;
				text = canvas;
				canvas = opts = void 0;
			} else if (argsNum === 3) {
				if (canvas.getContext && typeof cb === "undefined") {
					cb = opts;
					opts = void 0;
				} else {
					cb = opts;
					opts = text;
					text = canvas;
					canvas = void 0;
				}
			}
		} else {
			if (argsNum < 1) throw new Error("Too few arguments provided");
			if (argsNum === 1) {
				text = canvas;
				canvas = opts = void 0;
			} else if (argsNum === 2 && !canvas.getContext) {
				opts = text;
				text = canvas;
				canvas = void 0;
			}
			return new Promise(function(resolve, reject) {
				try {
					resolve(renderFunc(QRCode.create(text, opts), canvas, opts));
				} catch (e) {
					reject(e);
				}
			});
		}
		try {
			const data = QRCode.create(text, opts);
			cb(null, renderFunc(data, canvas, opts));
		} catch (e) {
			cb(e);
		}
	}
	exports.create = QRCode.create;
	exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
	exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
	exports.toString = renderCanvas.bind(null, function(data, _, opts) {
		return SvgRenderer.render(data, opts);
	});
})))(), 1);
var MemberQRModal = ({ member, onClose }) => {
	const [qrDataUrl, setQrDataUrl] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [isGenerating, setIsGenerating] = (0, import_react.useState)(false);
	const passCardRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!member) return;
		let isMounted = true;
		setIsGenerating(true);
		const verificationPayload = JSON.stringify({
			org: "Shri Ganesh Mitra Mandali, H. Hosahalli",
			memberId: member.id,
			userId: member.userId,
			name: member.fullName,
			role: member.role,
			joined: member.joinedAt,
			village: member.villageAddress || "H. Hosahalli",
			code: `GMM-${member.id.slice(0, 8).toUpperCase()}`,
			verified: true,
			timestamp: (/* @__PURE__ */ new Date()).toISOString()
		});
		import_browser.toDataURL(verificationPayload, {
			width: 320,
			margin: 2,
			color: {
				dark: "#7c2d12",
				light: "#ffffff"
			},
			errorCorrectionLevel: "H"
		}).then((url) => {
			if (isMounted) {
				setQrDataUrl(url);
				setIsGenerating(false);
			}
		}).catch(() => {
			if (isMounted) setIsGenerating(false);
		});
		return () => {
			isMounted = false;
		};
	}, [member]);
	if (!member) return null;
	const memberPassId = `GMM-${member.id.slice(0, 8).toUpperCase()}`;
	const handleCopyCode = async () => {
		try {
			await navigator.clipboard.writeText(memberPassId);
			setCopied(true);
			setTimeout(() => setCopied(false), 2e3);
		} catch {}
	};
	const handleDownloadQR = () => {
		if (!qrDataUrl) return;
		const link = document.createElement("a");
		link.download = `GMM-EventPass-${member.fullName.replace(/\s+/g, "_")}-${memberPassId}.png`;
		link.href = qrDataUrl;
		link.click();
	};
	const handleShare = async () => {
		if (navigator.share) try {
			await navigator.share({
				title: `${member.fullName} - Ganesh Mitra Mandali Event Pass`,
				text: `Official Event Identity Verification Pass for ${member.fullName} (ID: ${memberPassId}) - Shri Ganesh Mitra Mandali, H. Hosahalli`
			});
		} catch {}
		else handleCopyCode();
	};
	const handlePrint = () => {
		window.print();
	};
	const initials = member.fullName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref: passCardRef,
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-200 relative animate-in zoom-in-95 duration-200 print:shadow-none print:border-none",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-gradient-to-r from-red-700 via-amber-600 to-red-800 p-4 text-white relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onClose,
							"aria-label": "Close pass",
							className: "absolute top-3.5 right-3.5 p-1 rounded-full bg-black/25 text-white/90 hover:text-white hover:bg-black/40 transition print:hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "p-1 rounded-lg bg-white/20 backdrop-blur-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-200" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-extrabold uppercase tracking-wider text-amber-200",
								children: "Official Community Event Pass"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold tracking-tight leading-snug",
							children: "Shri Ganesh Mitra Mandali"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-amber-100/90 font-medium",
							children: "H. Hosahalli Village"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3.5",
							children: [member.avatarUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: member.avatarUrl,
								alt: member.fullName,
								referrerPolicy: "no-referrer",
								className: "w-14 h-14 rounded-2xl object-cover ring-2 ring-amber-400 shadow-xs"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-14 h-14 rounded-2xl bg-gradient-to-br from-red-100 to-amber-100 text-red-800 font-extrabold text-base flex items-center justify-center ring-2 ring-amber-400 shadow-xs",
								children: initials
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-base font-extrabold text-slate-900 truncate",
											children: member.fullName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800",
											children: member.role === "admin" ? "Committee Member" : "Verified Member"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded",
											children: memberPassId
										})]
									}),
									member.villageAddress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 flex items-center gap-1 mt-1 truncate",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-slate-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: member.villageAddress
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 bg-gradient-to-b from-amber-50/70 to-orange-50/40 border border-amber-200/80 rounded-2xl flex flex-col items-center justify-center relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-white p-3 rounded-xl shadow-xs border border-amber-200/60 ring-4 ring-amber-100/50",
								children: isGenerating ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-44 h-44 flex flex-col items-center justify-center gap-2 text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-8 h-8 animate-pulse text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs",
										children: "Generating QR..."
									})]
								}) : qrDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: qrDataUrl,
									alt: `QR Code verification pass for ${member.fullName}`,
									className: "w-44 h-44 object-contain rounded-lg"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-44 h-44 flex items-center justify-center text-xs text-red-500",
									children: "QR Error"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 text-center space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-[11px] font-bold text-amber-900",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-3.5 h-3.5 text-amber-700" }), "Scan for Event Entry Verification"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-slate-500",
									children: "Authorized for Ganesh Utsav, Sports Meets & Mandali Assemblies"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2 text-[10px] text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-slate-400 text-[9px] uppercase font-semibold",
								children: "Member Since"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-medium text-slate-700 flex items-center gap-1 mt-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3 h-3 text-slate-400" }), new Date(member.joinedAt).toLocaleDateString([], {
									month: "short",
									year: "numeric"
								})]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-slate-400 text-[9px] uppercase font-semibold",
								children: "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-emerald-700 flex items-center gap-1 mt-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" }), "Active Member"]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-2 pt-1 print:hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleDownloadQR,
									disabled: !qrDataUrl,
									className: "py-2 px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition active:scale-95 disabled:opacity-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Pass" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleCopyCode,
									className: "py-2 px-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition active:scale-95",
									children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-emerald-700",
										children: "Copied!"
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5 text-slate-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Copy ID" })] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: handleShare,
									className: "py-2 px-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition active:scale-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share" })]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-2.5 bg-slate-50 border-t border-slate-100 text-center flex items-center justify-between text-[10px] text-slate-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "H. Hosahalli Ganesh Mitra Mandali" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handlePrint,
						className: "hover:text-slate-600 flex items-center gap-1 font-medium print:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3 h-3" }), "Print"]
					})]
				})
			]
		})
	});
};
//#endregion
//#region src/components/EventQRVerifierModal.tsx
var EventQRVerifierModal = ({ members, onClose, onSelectMemberPass }) => {
	const [inputCode, setInputCode] = (0, import_react.useState)("");
	const [scannedResult, setScannedResult] = (0, import_react.useState)({ status: "idle" });
	const handleVerify = (textToVerify) => {
		const query = textToVerify.trim();
		if (!query) return;
		let targetMemberId = "";
		let targetUserId = "";
		let targetPassCode = "";
		try {
			if (query.startsWith("{") && query.endsWith("}")) {
				const parsed = JSON.parse(query);
				targetMemberId = parsed.memberId || "";
				targetUserId = parsed.userId || "";
				targetPassCode = parsed.code || "";
			}
		} catch {}
		const cleanQuery = query.toLowerCase().replace(/^gmm-/, "");
		const found = members.find((m) => {
			if (targetMemberId && m.id === targetMemberId) return true;
			if (targetUserId && m.userId === targetUserId) return true;
			if (targetPassCode && `gmm-${m.id.slice(0, 8).toUpperCase()}` === targetPassCode.toUpperCase()) return true;
			if (m.id.toLowerCase() === query.toLowerCase()) return true;
			if (m.id.toLowerCase().startsWith(cleanQuery)) return true;
			if (m.mobileNumber && m.mobileNumber.includes(query)) return true;
			if (m.fullName.toLowerCase() === query.toLowerCase()) return true;
			return false;
		});
		if (found) setScannedResult({
			status: "valid",
			member: found,
			details: "Official verified member of Shri Ganesh Mitra Mandali, H. Hosahalli"
		});
		else setScannedResult({
			status: "invalid",
			details: "No active member matches this QR code or ID in the community registry."
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-gradient-to-r from-slate-900 to-amber-950 p-4 text-white flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "p-1.5 rounded-lg bg-amber-500/20 text-amber-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scan, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold",
							children: "Event Gate Pass Verifier"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-slate-300",
							children: "Verify member identity QR codes for in-person community events"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "p-1 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-bold text-slate-700",
								children: "Paste Scanned QR Code Data or Enter Member ID / Phone:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 absolute left-3 top-2.5 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: inputCode,
										onChange: (e) => setInputCode(e.target.value),
										onKeyDown: (e) => e.key === "Enter" && handleVerify(inputCode),
										placeholder: "e.g. GMM-A1B2C3D4 or scan data...",
										className: "w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleVerify(inputCode),
									className: "px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs transition active:scale-95 shrink-0",
									children: "Verify"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-400 font-medium",
								children: "Quick test sample from approved members:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1.5 overflow-x-auto pb-1 text-xs",
								children: members.slice(0, 4).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										const code = `GMM-${m.id.slice(0, 8).toUpperCase()}`;
										setInputCode(code);
										handleVerify(code);
									},
									className: "px-2 py-1 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-900 text-[11px] font-medium shrink-0 transition",
									children: [
										m.fullName.split(" ")[0],
										" (",
										`GMM-${m.id.slice(0, 4)}`,
										")"
									]
								}, m.id))
							})]
						}),
						scannedResult.status === "valid" && scannedResult.member && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-3 animate-in zoom-in-95",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-emerald-800 font-bold text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "VERIFIED IDENTITY PASS — VALID ENTRY" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3 bg-white p-3 rounded-xl border border-emerald-100 shadow-2xs",
									children: [scannedResult.member.avatarUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: scannedResult.member.avatarUrl,
										alt: scannedResult.member.fullName,
										className: "w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-400"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-sm flex items-center justify-center",
										children: scannedResult.member.fullName[0]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex-1 min-w-0 space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-sm font-bold text-slate-900 truncate",
													children: scannedResult.member.fullName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800",
													children: scannedResult.member.role === "admin" ? "Committee" : "Member"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-mono text-slate-500",
												children: ["ID: GMM-", scannedResult.member.id.slice(0, 8).toUpperCase()]
											}),
											scannedResult.member.villageAddress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-slate-600 flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-slate-400" }), scannedResult.member.villageAddress]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[10px] text-slate-400 flex items-center gap-1 pt-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3 h-3" }),
													"Member since",
													" ",
													new Date(scannedResult.member.joinedAt).toLocaleDateString([], {
														month: "short",
														year: "numeric"
													})
												]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-end gap-2 pt-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onSelectMemberPass(scannedResult.member),
										className: "px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-xs",
										children: "View Full Event Pass"
									})
								})
							]
						}),
						scannedResult.status === "invalid" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-xs text-red-800 animate-in zoom-in-95",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-red-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "block font-bold",
								children: "Verification Failed: Unrecognized Pass"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-red-700 text-[11px] mt-0.5",
								children: scannedResult.details
							})] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-slate-500 text-[11px]",
						children: "H. Hosahalli Ganesh Mitra Mandali Verification"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "px-3 py-1 rounded-lg text-slate-600 hover:bg-slate-200 font-semibold",
						children: "Close"
					})]
				})
			]
		})
	});
};
//#endregion
//#region src/components/ExitMandaliModal.tsx
var COMMON_REASONS = [
	"Relocating outside H. Hosahalli",
	"Personal commitments & time constraints",
	"Stepping down for new youth leaders",
	"Prefer being general devotee visitor"
];
var ExitMandaliModal = ({ isOpen, onClose, onSuccess }) => {
	const { currentUser, exitMandaliSession } = useAuth();
	const [reason, setReason] = (0, import_react.useState)("");
	const [selectedPreset, setSelectedPreset] = (0, import_react.useState)(null);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)(null);
	const [confirmedChecked, setConfirmedChecked] = (0, import_react.useState)(false);
	if (!isOpen || !currentUser) return null;
	const handleSelectPreset = (preset) => {
		setSelectedPreset(preset);
		setReason(preset);
	};
	const handleConfirmExit = async (e) => {
		e.preventDefault();
		if (!confirmedChecked) {
			setErrorMessage("Please check the confirmation box to proceed.");
			return;
		}
		setIsSubmitting(true);
		setErrorMessage(null);
		try {
			await exitMandaliSession(reason.trim() || selectedPreset || "Voluntary exit as per member wish");
			if (onSuccess) onSuccess();
			onClose();
		} catch (err) {
			setErrorMessage(err instanceof Error ? err.message : "Failed to process mandali exit. Please check your network and try again.");
		} finally {
			setIsSubmitting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-[var(--bg-surface)] dark:bg-slate-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[var(--border-default)] dark:border-slate-800 flex flex-col my-8 text-[var(--text-primary)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-red-700 via-amber-700 to-amber-800 text-white p-5 sm:p-6 relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					disabled: isSubmitting,
					className: "absolute top-4 right-4 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-amber-100 hover:text-white transition",
					"aria-label": "Close modal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center text-amber-200 shrink-0 ring-2 ring-white/20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-6 h-6 stroke-[2]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-extrabold uppercase tracking-widest text-amber-200 bg-black/25 px-2 py-0.5 rounded-full",
								children: "Voluntary Departure"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-black text-white tracking-tight mt-0.5",
							children: "Exit Ganesh Mitra Mandali"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-amber-100/90",
							children: "You can exit or step down from the mandali anytime as your wish"
						})
					] })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleConfirmExit,
				className: "p-5 sm:p-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/50 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-10 h-10 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-extrabold text-sm flex items-center justify-center shrink-0",
							children: currentUser.fullName?.[0]?.toUpperCase() || "M"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-xs font-bold text-slate-900 dark:text-slate-100 truncate",
								children: currentUser.fullName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono",
								children: [
									"+91 ",
									currentUser.mobileNumber,
									" · Current Status: Active Member"
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "What happens when you exit Mandali:" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "text-xs text-slate-600 dark:text-slate-300 space-y-1.5 pl-6 list-disc leading-relaxed",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Public Directory:" }), " Your profile will be removed from the active committee & members directory."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Event Pass:" }), " Your official member QR check-in pass will be deactivated."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Devotee Visitor Mode:" }), " You will remain logged in as a Devotee/Public Visitor, allowing you to view public festival schedules, announcements, and village emergency alerts."] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Rejoining:" }), " You have full freedom to re-apply or rejoin Ganesh Mitra Mandali whenever you wish in the future!"] })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-700 dark:text-slate-300",
								children: "Reason or Note for Mandali (Optional)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: COMMON_REASONS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleSelectPreset(preset),
									className: `text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition text-left ${selectedPreset === preset ? "bg-amber-100 dark:bg-amber-950/60 border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-200 font-bold" : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
									children: preset
								}, preset))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: reason,
								onChange: (e) => {
									setReason(e.target.value);
									setSelectedPreset(null);
								},
								placeholder: "Leave a message for the committee or reason for stepping down...",
								className: "w-full text-xs p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-[var(--bg-input)] text-[var(--text-primary)] focus:ring-2 focus:ring-red-500 focus:border-red-500 mt-2"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3 bg-red-50/70 dark:bg-red-950/30 border border-red-200/80 dark:border-red-900/40 rounded-2xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-2.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: confirmedChecked,
								onChange: (e) => setConfirmedChecked(e.target.checked),
								className: "mt-0.5 w-4 h-4 text-red-600 rounded border-slate-300 dark:border-slate-600 focus:ring-red-500"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-red-950 dark:text-red-200 leading-snug",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold block",
									children: "I wish to voluntary exit from Ganesh Mitra Mandali"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-red-700 dark:text-red-300",
									children: "I understand I will step down from active member roles, but can rejoin anytime as my wish."
								})]
							})]
						})
					}),
					errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2.5 bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 text-xs font-semibold rounded-xl border border-red-200 dark:border-red-800 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMessage })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2 flex items-center justify-end gap-2.5 border-t border-slate-100 dark:border-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							disabled: isSubmitting,
							className: "px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition",
							children: "Cancel / Stay in Mandali"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isSubmitting || !confirmedChecked,
							className: "px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-md transition active:scale-95 disabled:opacity-50 flex items-center gap-1.5",
							children: isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Processing Exit..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Confirm Exit from Mandali" })] })
						})]
					})
				]
			})]
		})
	});
};
//#endregion
//#region src/components/EditMemberProfileModal.tsx
var DEVOTIONAL_AVATARS$1 = [
	{
		label: "Ganesh Gold",
		url: "https://images.unsplash.com/photo-1567591974584-f1832d9e605d?auto=format&fit=crop&w=200&q=80"
	},
	{
		label: "Murti Blessing",
		url: "https://images.unsplash.com/photo-1599818817757-d35272a08342?auto=format&fit=crop&w=200&q=80"
	},
	{
		label: "Temple Light",
		url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=200&q=80"
	},
	{
		label: "Festive Diya",
		url: "https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?auto=format&fit=crop&w=200&q=80"
	}
];
var AVAILABLE_AREAS$1 = [
	"Pooja & Rituals",
	"Prasada Distribution",
	"Stage & Decoration",
	"Sound & Lighting",
	"Cultural Programs",
	"Finance & Accounts",
	"Crowd & Queue Management",
	"Youth Volunteer"
];
var EditMemberProfileModal = ({ isOpen, onClose, onSaved, initialProfile }) => {
	const { currentUser, updateUserSession } = useAuth();
	const [fullName, setFullName] = (0, import_react.useState)(initialProfile?.fullName || currentUser?.fullName || "");
	const [villageAddress, setVillageAddress] = (0, import_react.useState)(initialProfile?.villageAddress || currentUser?.villageAddress || "");
	const [bio, setBio] = (0, import_react.useState)(initialProfile?.bio || currentUser?.bio || "");
	const [avatarUrl, setAvatarUrl] = (0, import_react.useState)(initialProfile?.avatarUrl || currentUser?.avatarUrl || "");
	const [isPhonePublic, setIsPhonePublic] = (0, import_react.useState)(initialProfile?.isPhonePublic ?? currentUser?.isPhonePublic ?? false);
	const [selectedAreas, setSelectedAreas] = (0, import_react.useState)(initialProfile?.areasOfInterest || currentUser?.areasOfInterest || []);
	const [isSaving, setIsSaving] = (0, import_react.useState)(false);
	const [success, setSuccess] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	if (!isOpen || !currentUser) return null;
	const toggleArea = (area) => {
		setSelectedAreas((prev) => prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]);
	};
	const handleSave = async (e) => {
		e.preventDefault();
		if (!fullName.trim()) {
			setError("Please provide your full name.");
			return;
		}
		setIsSaving(true);
		setError(null);
		const payload = {
			fullName: fullName.trim(),
			villageAddress: villageAddress.trim() || void 0,
			bio: bio.trim() || void 0,
			avatarUrl: avatarUrl.trim() || void 0,
			isPhonePublic,
			areasOfInterest: selectedAreas
		};
		try {
			await updateUserSession(payload);
			if (currentUser.isApproved) await updateProfile(currentUser.uid, payload);
			setSuccess(true);
			if (onSaved) onSaved();
			setTimeout(() => {
				setSuccess(false);
				onClose();
			}, 1e3);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to save profile changes. Please try again.");
		} finally {
			setIsSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-amber-200 flex flex-col my-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-red-600 via-amber-600 to-amber-700 text-white p-5 sm:p-6 relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					disabled: isSaving,
					className: "absolute top-4 right-4 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-amber-100 hover:text-white transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center text-amber-200 shrink-0 ring-2 ring-white/20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-6 h-6 stroke-[2]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-extrabold uppercase tracking-widest text-amber-200 bg-black/25 px-2 py-0.5 rounded-full",
							children: "Member Profile Management"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-black text-white tracking-tight mt-0.5",
							children: "Edit Mandali Membership Details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-amber-100/90",
							children: "Update your public profile, residence, and areas of service as your wish"
						})
					] })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSave,
				className: "p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-bold text-slate-800 mb-1",
						children: "Full Name *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						required: true,
						value: fullName,
						onChange: (e) => setFullName(e.target.value),
						placeholder: "e.g. Ramesh Gowda",
						className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-slate-900 placeholder:text-slate-400 font-medium"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-bold text-slate-800 mb-1",
						children: "Village Area / Residence (H. Hosahalli)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-slate-400 absolute left-3 top-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: villageAddress,
							onChange: (e) => setVillageAddress(e.target.value),
							placeholder: "e.g. Near Temple Square, Main Street, H. Hosahalli",
							className: "w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-slate-900 placeholder:text-slate-400 font-medium"
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-bold text-slate-800 mb-1",
						children: "About Me / Devotional Service Note"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 2,
						value: bio,
						onChange: (e) => setBio(e.target.value),
						placeholder: "Brief note about your role or enthusiasm for Ganesh Mandali...",
						className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-slate-900 placeholder:text-slate-400 font-medium"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block text-xs font-bold text-slate-800 mb-1.5",
						children: "Areas of Service & Interest (Choose as your wish)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: AVAILABLE_AREAS$1.map((area) => {
							const isSelected = selectedAreas.includes(area);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => toggleArea(area),
								className: `text-[11px] font-semibold px-2.5 py-1.5 rounded-xl border transition flex items-center gap-1.5 cursor-pointer ${isSelected ? "bg-red-600 text-white border-red-600 shadow-2xs font-bold" : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"}`,
								children: [isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: area })]
							}, area);
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageGalleryPicker, {
						value: avatarUrl,
						onChange: setAvatarUrl,
						label: "Profile Photo / Avatar",
						helperText: "Add directly from your device photo gallery or take a new picture",
						shape: "circle",
						presets: DEVOTIONAL_AVATARS$1
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-3 bg-slate-50 border border-slate-200 rounded-2xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-2.5 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: isPhonePublic,
								onChange: (e) => setIsPhonePublic(e.target.checked),
								className: "mt-0.5 w-4 h-4 text-red-600 rounded border-slate-300 focus:ring-red-500"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs text-slate-700 leading-snug",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold block",
									children: "Public Phone Visibility"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-slate-500",
									children: [
										"Allow fellow mandali members to see and call +91 ",
										currentUser.mobileNumber,
										" in the directory for festival coordination."
									]
								})]
							})]
						})
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2.5 bg-red-50 text-red-700 text-xs font-semibold rounded-xl border border-red-200",
						children: error
					}),
					success && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2.5 bg-emerald-50 text-emerald-800 text-xs font-bold rounded-xl border border-emerald-200 flex items-center gap-2 animate-in fade-in",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Membership profile details saved successfully!" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2 flex items-center justify-end gap-2.5 border-t border-slate-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							disabled: isSaving,
							className: "px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 transition",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: isSaving,
							className: "px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-md transition active:scale-95 disabled:opacity-50 flex items-center gap-1.5",
							children: isSaving ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saving..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Profile" })] })
						})]
					})
				]
			})]
		})
	});
};
//#endregion
//#region src/components/MemberDetailModal.tsx
var MemberDetailModal = ({ member, isOpen, onClose, onOpenQRPass, onEditProfile, onExitMandali, onNavigate }) => {
	const { currentUser, isLoggedIn } = useAuth();
	const [copiedId, setCopiedId] = (0, import_react.useState)(false);
	const [copiedPhone, setCopiedPhone] = (0, import_react.useState)(false);
	const [copiedShare, setCopiedShare] = (0, import_react.useState)(false);
	const [isUpdatingStatus, setIsUpdatingStatus] = (0, import_react.useState)(false);
	const [statusMessage, setStatusMessage] = (0, import_react.useState)(null);
	const [statusNoteInput, setStatusNoteInput] = (0, import_react.useState)("");
	const [showStatusControls, setShowStatusControls] = (0, import_react.useState)(false);
	if (!isOpen || !member) return null;
	const isMe = currentUser && (member.userId === currentUser.uid || member.id === currentUser.uid);
	const isAdmin = currentUser?.role === "admin";
	const memberCode = `GMM-${member.id.slice(0, 8).toUpperCase()}`;
	const effectiveStatus = member.status || "active";
	const joinDate = member.joinedAt ? new Date(member.joinedAt) : null;
	const formattedJoinDate = joinDate && !isNaN(joinDate.getTime()) ? joinDate.toLocaleDateString("en-IN", {
		day: "numeric",
		month: "long",
		year: "numeric"
	}) : "Registered Member";
	const getJoiningDuration = () => {
		if (!joinDate || isNaN(joinDate.getTime())) return null;
		const diffTime = Math.abs(Date.now() - joinDate.getTime());
		const diffDays = Math.ceil(diffTime / 864e5);
		if (diffDays < 30) return diffDays <= 1 ? "Joined recently" : `Joined ${diffDays} days ago`;
		const diffMonths = Math.floor(diffDays / 30);
		if (diffMonths < 12) return `Joined ${diffMonths} ${diffMonths === 1 ? "month" : "months"} ago`;
		const diffYears = Math.floor(diffDays / 365);
		return `Joined ${diffYears} ${diffYears === 1 ? "year" : "years"} ago`;
	};
	const cleanPhone = member.mobileNumber ? member.mobileNumber.replace(/\D/g, "") : "";
	const canViewPhone = member.isPhonePublic || isMe || isAdmin || isLoggedIn;
	const handleCopyId = async () => {
		try {
			await navigator.clipboard.writeText(memberCode);
			setCopiedId(true);
			setTimeout(() => setCopiedId(false), 2e3);
		} catch {}
	};
	const handleCopyPhone = async () => {
		if (!member.mobileNumber) return;
		try {
			await navigator.clipboard.writeText(member.mobileNumber);
			setCopiedPhone(true);
			setTimeout(() => setCopiedPhone(false), 2e3);
		} catch {}
	};
	/**
	* Generates and downloads a standard vCard (.vcf) file to save directly
	* to Android, iPhone, or Desktop contacts.
	*/
	const handleDownloadVCard = () => {
		const vCardLines = [
			"BEGIN:VCARD",
			"VERSION:3.0",
			`FN:${member.fullName}`,
			member.mobileNumber ? `TEL;TYPE=CELL,VOICE:+91${cleanPhone}` : "",
			"ORG:Shri Ganesh Mitra Mandali, H. Hosahalli",
			`TITLE:${member.role === "admin" ? "Committee Member" : "Mandali Member"}`,
			`ADR;TYPE=HOME:;;${member.villageAddress || "H. Hosahalli Village"};;;Mandya;Karnataka;India`,
			`NOTE:Member ID: ${memberCode}. Status: ${effectiveStatus}. Joined: ${formattedJoinDate}`,
			"END:VCARD"
		].filter(Boolean);
		const blob = new Blob([vCardLines.join("\r\n")], { type: "text/vcard;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.setAttribute("download", `${member.fullName.replace(/\s+/g, "_")}_GMM.vcf`);
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	/**
	* Shares member details via Web Share API or copies to clipboard
	*/
	const handleShareMember = async () => {
		const shareText = `Shri Ganesh Mitra Mandali, H. Hosahalli\nMember: ${member.fullName}\nID: ${memberCode}\nRole: ${member.role === "admin" ? "Committee Admin" : "Member"}\nStatus: ${effectiveStatus.toUpperCase()}\nJoined: ${formattedJoinDate}${member.mobileNumber && canViewPhone ? `\nPhone: +91 ${member.mobileNumber}` : ""}\nVillage: ${member.villageAddress || "H. Hosahalli"}`;
		if (navigator.share) try {
			await navigator.share({
				title: `${member.fullName} - Ganesh Mitra Mandali Member`,
				text: shareText
			});
		} catch {}
		else try {
			await navigator.clipboard.writeText(shareText);
			setCopiedShare(true);
			setTimeout(() => setCopiedShare(false), 2e3);
		} catch {}
	};
	const handleStatusChange = async (newStatus) => {
		if (!currentUser) return;
		setIsUpdatingStatus(true);
		setStatusMessage(null);
		try {
			await updateMemberStatus(member.userId || member.id, newStatus, currentUser.uid, currentUser.fullName || "Admin", statusNoteInput.trim() || void 0);
			setStatusMessage(`Status updated to ${newStatus.toUpperCase()}`);
			setShowStatusControls(false);
			setStatusNoteInput("");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Failed to update status. Please try again.";
			setStatusMessage(msg);
		} finally {
			setIsUpdatingStatus(false);
		}
	};
	const getStatusBadge = (status) => {
		switch (status) {
			case "active": return {
				bg: "bg-emerald-50 text-emerald-800 border-emerald-300",
				dot: "bg-emerald-500",
				label: "Active Member",
				desc: "Verified and participating in community events",
				icon: CircleCheck
			};
			case "pending": return {
				bg: "bg-amber-50 text-amber-800 border-amber-300",
				dot: "bg-amber-500",
				label: "Pending Oversight",
				desc: "Awaiting leadership review or profile verification",
				icon: Clock
			};
			case "inactive": return {
				bg: "bg-slate-100 text-slate-700 border-slate-300",
				dot: "bg-slate-400",
				label: "Inactive",
				desc: "Temporary pause in active festival responsibilities",
				icon: TriangleAlert
			};
			case "exited": return {
				bg: "bg-rose-50 text-rose-800 border-rose-300",
				dot: "bg-rose-500",
				label: "Exited Mandali",
				desc: "Voluntarily exited or moved outside H. Hosahalli",
				icon: UserMinus
			};
			default: return {
				bg: "bg-emerald-50 text-emerald-800 border-emerald-300",
				dot: "bg-emerald-500",
				label: "Active",
				desc: "Community member",
				icon: CircleCheck
			};
		}
	};
	const statusConfig = getStatusBadge(effectiveStatus);
	const StatusIcon = statusConfig.icon;
	const initials = member.fullName.split(" ").filter(Boolean).map((n) => n[0]).join("").slice(0, 2).toUpperCase() || "GM";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative bg-gradient-to-r from-red-800 via-amber-700 to-amber-600 p-5 text-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onClose,
							className: "absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white/90 hover:text-white transition active:scale-95",
							"aria-label": "Close detail view",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-black uppercase tracking-wider bg-black/30 px-2 py-0.5 rounded-full text-amber-200",
								children: "Shri Ganesh Mitra Mandali"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-amber-100/90 font-mono",
								children: "H. Hosahalli"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3.5 mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative shrink-0",
								children: [member.avatarUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: member.avatarUrl,
									alt: member.fullName,
									referrerPolicy: "no-referrer",
									className: "w-16 h-16 sm:w-18 sm:h-18 rounded-2xl object-cover ring-4 ring-white/30 shadow-md bg-white"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-amber-100 text-amber-900 font-black text-xl flex items-center justify-center ring-4 ring-white/30 shadow-md",
									children: initials
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${statusConfig.dot}`,
									title: statusConfig.label
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-lg sm:text-xl font-extrabold text-white truncate",
										children: member.fullName
									}), isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[9px] font-black uppercase tracking-wider bg-amber-400 text-slate-900 px-2 py-0.5 rounded-full",
										children: "You"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mt-1 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleCopyId,
											className: "inline-flex items-center gap-1 text-[11px] font-mono bg-black/30 hover:bg-black/50 text-amber-200 px-2 py-0.5 rounded-md transition",
											title: "Click to copy official member ID",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: memberCode }), copiedId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-emerald-300" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3 h-3 opacity-70" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${member.role === "admin" ? "bg-amber-300 text-amber-950" : "bg-white/20 text-white"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: member.role === "admin" ? "Committee Admin" : "Mandali Member" })]
										}),
										canViewPhone && member.mobileNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => openDialer(member.mobileNumber, e),
												className: "inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white px-2.5 py-0.5 rounded-full transition shadow-xs cursor-pointer",
												title: "Open Phone Dialpad",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dial" })]
											}), cleanPhone.length >= 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => openWhatsApp(member.mobileNumber, `Namaskara ${member.fullName}, regarding Shri Ganesh Mitra Mandali H. Hosahalli...`, e),
												className: "inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-50 hover:bg-emerald-100 active:scale-95 text-emerald-800 px-2.5 py-0.5 rounded-full transition shadow-xs cursor-pointer",
												title: "Chat on WhatsApp",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
											})]
										})
									]
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 sm:p-5 overflow-y-auto space-y-4 text-slate-800",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl border bg-slate-50 border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${statusConfig.bg}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusIcon, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-slate-900",
												children: "Status:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `text-[11px] font-bold px-2 py-0.5 rounded-full border ${statusConfig.bg} flex items-center gap-1`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full ${statusConfig.dot}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusConfig.label })]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-slate-500 truncate",
											children: statusConfig.desc
										}),
										member.statusNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-amber-900 bg-amber-50 px-2 py-0.5 rounded mt-1 border border-amber-200/80 inline-block",
											children: ["Note: ", member.statusNote]
										})
									]
								})]
							}), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowStatusControls(!showStatusControls),
								className: "text-xs font-bold text-amber-800 hover:text-amber-950 bg-amber-100/70 hover:bg-amber-200 px-3 py-1.5 rounded-xl transition flex items-center gap-1 self-start sm:self-auto shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-3.5 h-3.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showStatusControls ? "Hide Oversight" : "Update Status" })]
							})]
						}),
						showStatusControls && isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/90 space-y-2.5 animate-in fade-in duration-150",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "text-xs font-extrabold text-amber-950 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3.5 h-3.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Committee Oversight Status" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-amber-700",
										children: "Audit logged"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1.5 flex-wrap",
									children: [
										"active",
										"pending",
										"inactive",
										"exited"
									].map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleStatusChange(st),
										disabled: isUpdatingStatus || effectiveStatus === st,
										className: `px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition flex items-center gap-1 border ${effectiveStatus === st ? "bg-amber-700 text-white border-amber-800 shadow-2xs" : "bg-white text-slate-700 border-slate-200 hover:bg-amber-100/60"} disabled:opacity-50`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: st })
									}, st))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-2 pt-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: statusNoteInput,
										onChange: (e) => setStatusNoteInput(e.target.value),
										placeholder: "Optional oversight remark or reason...",
										className: "w-full text-xs px-2.5 py-1.5 rounded-xl border border-amber-300 bg-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500"
									})
								}),
								statusMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200",
									children: statusMessage
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl border border-slate-200/90 bg-white space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Membership Timeline & Joining Date" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-semibold text-slate-400 block",
												children: "Official Joining Date"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-slate-900 block",
												children: formattedJoinDate
											}),
											getJoiningDuration() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-amber-700 font-medium block",
												children: getJoiningDuration()
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-semibold text-slate-400 block",
												children: "Mandali Tenure & Status"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-slate-900 block capitalize",
												children: effectiveStatus === "exited" ? "Former Member" : `${effectiveStatus} Member`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-500 block",
												children: "H. Hosahalli Mandali Unit"
											})
										]
									})]
								}),
								member.exitedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold block",
										children: ["Exited On: ", new Date(member.exitedAt).toLocaleDateString()]
									}), member.statusNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] block text-rose-800",
										children: ["Reason: ", member.statusNote]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 rounded-2xl border border-slate-200/90 bg-white space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Additional Contact Information" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-semibold text-slate-400 block",
											children: "Mobile Number"
										}), canViewPhone && member.mobileNumber ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-mono font-bold text-slate-900 tracking-wide",
											children: ["+91 ", member.mobileNumber]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-slate-500 italic",
											children: "Contact number marked private"
										})]
									}), canViewPhone && member.mobileNumber ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: handleCopyPhone,
												className: "p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 transition",
												title: "Copy Phone Number",
												children: copiedPhone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => openDialer(member.mobileNumber, e),
												className: "flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs shadow-2xs transition cursor-pointer",
												title: "Redirect to Phone Dialpad",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dial" })]
											}),
											cleanPhone.length >= 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => openWhatsApp(member.mobileNumber, `Namaskara ${member.fullName}, regarding Shri Ganesh Mitra Mandali H. Hosahalli...`, e),
												className: "flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 active:scale-95 text-emerald-800 border border-emerald-300 font-bold text-xs transition cursor-pointer",
												title: "Open WhatsApp Chat",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] text-slate-400 font-medium",
										children: "Private"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-semibold text-slate-400 block flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Village Address & Residence" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold text-slate-800",
											children: member.villageAddress || "H. Hosahalli Village, Mandya District, Karnataka"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-slate-500",
											children: "Local resident of Shri Ganesh Mitra Mandali jurisdiction"
										})
									]
								}),
								member.bio && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-semibold text-slate-400 block flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3 h-3 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "About / Devotee Message" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-700 italic leading-relaxed",
										children: [
											"\"",
											member.bio,
											"\""
										]
									})]
								}),
								member.areasOfInterest && member.areasOfInterest.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] font-semibold text-slate-400 block flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "w-3 h-3 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Volunteer Responsibilities & Interests" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: member.areasOfInterest.map((interest) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-bold bg-amber-100/80 text-amber-900 border border-amber-300/70 px-2 py-0.5 rounded-lg flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-2.5 h-2.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: interest })]
										}, interest))
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1",
							children: [
								canViewPhone && member.mobileNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleDownloadVCard,
									className: "py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 border border-slate-200",
									title: "Save contact file (.vcf) directly to phone or computer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-slate-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Contact" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleShareMember,
									className: "py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 border border-slate-200",
									title: "Share member profile or copy details",
									children: copiedShare ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-emerald-700",
										children: "Copied!"
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5 text-slate-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Share Profile" })] })
								}),
								onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onClose();
										onNavigate("chat");
									},
									className: "py-2 px-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-800 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 border border-red-200 col-span-2 sm:col-span-1",
									title: "Open Mandali Group Chat",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5 text-red-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mandali Chat" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 flex flex-col sm:flex-row items-center gap-2",
							children: [
								onOpenQRPass && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onClose();
										onOpenQRPass(member);
									},
									className: "w-full sm:flex-1 py-2.5 px-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 font-extrabold text-xs flex items-center justify-center gap-2 transition active:scale-95 shadow-2xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-4 h-4 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Official Event Pass" })]
								}),
								isMe && onEditProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onClose();
										onEditProfile();
									},
									className: "w-full sm:w-auto py-2.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5 text-slate-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Profile" })]
								}),
								isMe && onExitMandali && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onClose();
										onExitMandali();
									},
									className: "w-full sm:w-auto py-2.5 px-4 rounded-2xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-3.5 h-3.5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exit" })]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px]",
						children: "H. Hosahalli Mandali Directory"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "px-4 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs transition",
						children: "Close"
					})]
				})
			]
		})
	});
};
//#endregion
//#region src/views/MembersView.tsx
var MembersView = ({ members, joinRequests = [], polls = [], issues = [], announcements = [], onNavigate, onOpenJoin, onOpenAuth }) => {
	const { currentUser, isLoggedIn, rejoinMandaliSession } = useAuth();
	const [activeTab, setActiveTab] = (0, import_react.useState)("approved");
	const [search, setSearch] = (0, import_react.useState)("");
	const [roleFilter, setRoleFilter] = (0, import_react.useState)("all");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [wingFilter, setWingFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("newest");
	const [viewMode, setViewMode] = (0, import_react.useState)("rows");
	const [selectedMemberForDetail, setSelectedMemberForDetail] = (0, import_react.useState)(null);
	const [showExitModal, setShowExitModal] = (0, import_react.useState)(false);
	const [showEditModal, setShowEditModal] = (0, import_react.useState)(false);
	const [isRejoining, setIsRejoining] = (0, import_react.useState)(false);
	const [rejectingReq, setRejectingReq] = (0, import_react.useState)(null);
	const [rejectReason, setRejectReason] = (0, import_react.useState)("");
	const [isProcessingId, setIsProcessingId] = (0, import_react.useState)(null);
	const [selectedMemberForQR, setSelectedMemberForQR] = (0, import_react.useState)(null);
	const [showVerifierModal, setShowVerifierModal] = (0, import_react.useState)(false);
	const myMemberProfile = (0, import_react.useMemo)(() => {
		if (!currentUser) return null;
		return members.find((m) => m.userId === currentUser.uid || m.id === currentUser.uid) || null;
	}, [members, currentUser]);
	const pendingRequests = (0, import_react.useMemo)(() => {
		return joinRequests.filter((r) => r.status === "pending");
	}, [joinRequests]);
	const statusCounts = (0, import_react.useMemo)(() => {
		const counts = {
			all: members.length,
			active: 0,
			pending: 0,
			inactive: 0
		};
		members.forEach((m) => {
			const st = m.status || "active";
			if (st === "active") counts.active++;
			else if (st === "pending") counts.pending++;
			else if (st === "inactive") counts.inactive++;
		});
		return counts;
	}, [members]);
	const filteredMembers = (0, import_react.useMemo)(() => {
		const q = search.toLowerCase().trim();
		const result = members.filter((m) => {
			const memberCode = `gmm-${m.id.slice(0, 8).toLowerCase()}`;
			const matchesSearch = !q || m.fullName.toLowerCase().includes(q) || memberCode.includes(q) || m.villageAddress && m.villageAddress.toLowerCase().includes(q) || m.role && (m.role === "admin" ? "committee admin administrator" : "member").includes(q) || m.bio && m.bio.toLowerCase().includes(q) || m.areasOfInterest && m.areasOfInterest.some((a) => a.toLowerCase().includes(q)) || m.mobileNumber && m.mobileNumber.includes(q);
			const matchesRole = roleFilter === "all" || m.role === roleFilter;
			const effectiveStatus = m.status || "active";
			const matchesStatus = statusFilter === "all" || effectiveStatus === statusFilter;
			const matchesWing = wingFilter === "all" || m.areasOfInterest && m.areasOfInterest.includes(wingFilter);
			return matchesSearch && matchesRole && matchesStatus && matchesWing;
		});
		result.sort((a, b) => {
			if (sortBy === "newest") return new Date(b.joinedAt || 0).getTime() - new Date(a.joinedAt || 0).getTime();
			if (sortBy === "oldest") return new Date(a.joinedAt || 0).getTime() - new Date(b.joinedAt || 0).getTime();
			if (sortBy === "name-asc") return a.fullName.localeCompare(b.fullName);
			if (sortBy === "name-desc") return b.fullName.localeCompare(a.fullName);
			if (sortBy === "status") {
				const order = {
					active: 1,
					pending: 2,
					inactive: 3,
					exited: 4
				};
				return (order[a.status || "active"] || 5) - (order[b.status || "active"] || 5);
			}
			return 0;
		});
		return result;
	}, [
		members,
		search,
		roleFilter,
		statusFilter,
		wingFilter,
		sortBy
	]);
	/**
	* Export the filtered directory to a CSV file for panchayat records & event planning
	*/
	const handleExportCSV = () => {
		if (filteredMembers.length === 0) return;
		const headers = [
			"Member ID",
			"Full Name",
			"Role",
			"Status",
			"Mobile",
			"Village Address",
			"Joined Date",
			"Volunteer Wings"
		];
		const rows = filteredMembers.map((m) => [
			`GMM-${m.id.slice(0, 8).toUpperCase()}`,
			`"${m.fullName.replace(/"/g, "\"\"")}"`,
			m.role === "admin" ? "Committee Admin" : "Member",
			(m.status || "active").toUpperCase(),
			m.isPhonePublic ? `+91 ${m.mobileNumber}` : "Private",
			`"${(m.villageAddress || "H. Hosahalli").replace(/"/g, "\"\"")}"`,
			m.joinedAt ? new Date(m.joinedAt).toLocaleDateString("en-IN") : "N/A",
			`"${(m.areasOfInterest || []).join("; ")}"`
		]);
		const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
		const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.setAttribute("download", `GMM_Members_Directory_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`);
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	/**
	* Print roster sheet for village notice board & check-in gates
	*/
	const handlePrintRoster = () => {
		window.print();
	};
	const [actionFeedback, setActionFeedback] = (0, import_react.useState)(null);
	const handleApprove = async (req) => {
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		setIsProcessingId(req.id);
		setActionFeedback(null);
		try {
			await approveJoinRequest(req, currentUser.uid, currentUser.fullName || "Mandali Member");
			setActionFeedback(`Approved membership for ${req.fullName}`);
			setTimeout(() => setActionFeedback(null), 3500);
		} catch (err) {
			setActionFeedback(err?.message || "Failed to approve member. Please check connection.");
			setTimeout(() => setActionFeedback(null), 4e3);
		} finally {
			setIsProcessingId(null);
		}
	};
	const handleConfirmReject = async () => {
		if (!rejectingReq || !currentUser) return;
		setIsProcessingId(rejectingReq.id);
		setActionFeedback(null);
		try {
			await rejectJoinRequest(rejectingReq.id, rejectingReq.userId, rejectingReq.fullName, rejectReason.trim() || "Application verified and rejected by mandali member.", currentUser.uid, currentUser.fullName || "Mandali Member");
			setActionFeedback(`Request rejected for ${rejectingReq.fullName}`);
			setTimeout(() => setActionFeedback(null), 3500);
			setRejectingReq(null);
			setRejectReason("");
		} catch (err) {
			setActionFeedback(err?.message || "Failed to reject request. Please check connection.");
			setTimeout(() => setActionFeedback(null), 4e3);
		} finally {
			setIsProcessingId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5 pb-12 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight",
					children: "Members & Approvals"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: "Community directory and member-driven join request approvals for H. Hosahalli"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 self-start sm:self-auto flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setShowVerifierModal(true),
						className: "flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300/80 font-bold text-xs shadow-2xs transition active:scale-95",
						title: "Scan or verify member QR passes at event entry gate",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scan, { className: "w-3.5 h-3.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Verify Event Pass" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: onOpenJoin,
						className: "flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition active:scale-95",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Apply to Join" })]
					})]
				})]
			}),
			actionFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs font-semibold flex items-center justify-between gap-3 animate-in fade-in",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: actionFeedback }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setActionFeedback(null),
					className: "text-amber-700 hover:text-amber-950 font-bold px-1.5 py-0.5 rounded",
					children: "✕"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto scrollbar-none",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("approved"),
						className: `flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl transition shrink-0 ${activeTab === "approved" ? "bg-red-600 text-white shadow-xs" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Approved Directory (",
							members.length,
							")"
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("activity"),
						className: `flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl transition shrink-0 ${activeTab === "activity" ? "bg-amber-600 text-white shadow-xs" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Member Activity Timeline" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("approvals"),
						className: `flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl transition relative shrink-0 ${activeTab === "approvals" ? "bg-emerald-600 text-white shadow-xs" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Pending Approvals (",
								pendingRequests.length,
								")"
							] }),
							pendingRequests.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-red-500 animate-ping absolute -top-0.5 -right-0.5" })
						]
					})
				]
			}),
			activeTab === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					myMemberProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-red-800 via-amber-700 to-amber-600 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-amber-400/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-2.5 rounded-xl bg-black/20 backdrop-blur-xs text-amber-300 shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-6 h-6" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-extrabold uppercase tracking-wider text-amber-200",
											children: "Your Official Event Pass"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-mono bg-black/30 px-1.5 py-0.5 rounded text-amber-100",
											children: ["GMM-", myMemberProfile.id.slice(0, 8).toUpperCase()]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-sm font-extrabold truncate text-white",
										children: myMemberProfile.fullName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-amber-100/90",
										children: "Display your unique QR code for instant identity check-in during community events"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 flex-wrap shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSelectedMemberForQR(myMemberProfile),
									className: "px-3.5 py-2 rounded-xl bg-white hover:bg-amber-50 text-slate-900 font-bold text-xs shadow-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-3.5 h-3.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Show Pass" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowEditModal(true),
									className: "px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/30 transition flex items-center gap-1.5 cursor-pointer",
									title: "Edit your mandali profile as your wish",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5 text-amber-200" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Profile" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowExitModal(true),
									className: "px-3.5 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-200 hover:text-white font-bold text-xs border border-red-400/40 transition flex items-center gap-1.5 cursor-pointer",
									title: "Exit from Ganesh Mitra Mandali as your wish",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-3.5 h-3.5 text-red-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exit Mandali" })]
								})
							]
						})]
					}),
					isLoggedIn && !myMemberProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-8 h-8 rounded-xl bg-amber-200/70 text-amber-900 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-amber-950 block",
								children: "Currently in Devotee / Visitor Mode"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-amber-800",
								children: "You can edit your details or rejoin Ganesh Mitra Mandali anytime as your wish!"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowEditModal(true),
								className: "px-3 py-1.5 rounded-xl border border-amber-300 text-amber-900 font-bold text-xs bg-white hover:bg-amber-100 transition flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Profile" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: async () => {
									setIsRejoining(true);
									try {
										await rejoinMandaliSession();
									} finally {
										setIsRejoining(false);
									}
								},
								disabled: isRejoining,
								className: "px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-xs transition flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isRejoining ? "Rejoining..." : "Rejoin Mandali" })]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 absolute left-3.5 top-3 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: search,
										onChange: (e) => setSearch(e.target.value),
										placeholder: "Search members by name, phone, role, interests, or residence...",
										className: "w-full text-xs pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white shadow-2xs focus:ring-2 focus:ring-red-500 focus:border-red-500"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0 self-start sm:self-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setViewMode("rows"),
										className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${viewMode === "rows" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
										title: "List / Table Row View",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rows" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setViewMode("cards"),
										className: `flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${viewMode === "cards" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
										title: "Grid Cards View",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cards" })]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-bold text-slate-500 shrink-0 mr-1 flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-3 h-3 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Status:" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setStatusFilter("all"),
											className: `px-2.5 py-1 text-[11px] font-bold rounded-lg transition whitespace-nowrap border ${statusFilter === "all" ? "bg-slate-900 text-white border-slate-900 shadow-2xs" : "bg-white text-slate-600 hover:bg-slate-50 border-slate-200"}`,
											children: [
												"All (",
												statusCounts.all,
												")"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setStatusFilter("active"),
											className: `px-2.5 py-1 text-[11px] font-bold rounded-lg transition whitespace-nowrap border flex items-center gap-1.5 ${statusFilter === "active" ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs" : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border-emerald-200"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full ${statusFilter === "active" ? "bg-white" : "bg-emerald-500 animate-pulse"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Active (",
												statusCounts.active,
												")"
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setStatusFilter("pending"),
											className: `px-2.5 py-1 text-[11px] font-bold rounded-lg transition whitespace-nowrap border flex items-center gap-1.5 ${statusFilter === "pending" ? "bg-amber-600 text-white border-amber-600 shadow-2xs" : "bg-amber-50 text-amber-800 hover:bg-amber-100 border-amber-200"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full ${statusFilter === "pending" ? "bg-white" : "bg-amber-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Pending (",
												statusCounts.pending,
												")"
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setStatusFilter("inactive"),
											className: `px-2.5 py-1 text-[11px] font-bold rounded-lg transition whitespace-nowrap border flex items-center gap-1.5 ${statusFilter === "inactive" ? "bg-slate-700 text-white border-slate-700 shadow-2xs" : "bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full ${statusFilter === "inactive" ? "bg-white" : "bg-slate-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Inactive (",
												statusCounts.inactive,
												")"
											] })]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg shrink-0 self-start sm:self-auto",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setRoleFilter("all"),
											className: `px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${roleFilter === "all" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
											children: "All Roles"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setRoleFilter("admin"),
											className: `px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${roleFilter === "admin" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
											children: "Committee"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setRoleFilter("member"),
											className: `px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors ${roleFilter === "member" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
											children: "Members"
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-slate-100 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 flex-wrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 bg-white border border-slate-200 rounded-xl px-2.5 py-1 shadow-2xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "w-3.5 h-3.5 text-amber-700" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-slate-600",
												children: "Wing:"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: wingFilter,
												onChange: (e) => setWingFilter(e.target.value),
												className: "text-[11px] font-semibold bg-transparent text-slate-800 focus:outline-none cursor-pointer",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "all",
														children: "All Volunteer Wings"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Pooja & Rituals",
														children: "Pooja & Rituals"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Prasada Distribution",
														children: "Prasada Distribution"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Stage & Decoration",
														children: "Stage & Decoration"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Sound & Lighting",
														children: "Sound & Lighting"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Cultural Programs",
														children: "Cultural Programs"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Finance & Accounts",
														children: "Finance & Accounts"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Crowd & Queue Management",
														children: "Crowd & Queue Management"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "Youth Volunteer",
														children: "Youth Volunteer"
													})
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 bg-white border border-slate-200 rounded-xl px-2.5 py-1 shadow-2xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpDown, { className: "w-3.5 h-3.5 text-slate-500" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-slate-600",
												children: "Sort:"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: sortBy,
												onChange: (e) => setSortBy(e.target.value),
												className: "text-[11px] font-semibold bg-transparent text-slate-800 focus:outline-none cursor-pointer",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "newest",
														children: "Recently Joined"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "oldest",
														children: "Earliest Members"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "name-asc",
														children: "Name (A to Z)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "name-desc",
														children: "Name (Z to A)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "status",
														children: "By Status (Active first)"
													})
												]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 self-end sm:self-auto shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleExportCSV,
										disabled: filteredMembers.length === 0,
										className: "flex items-center gap-1 px-3 py-1 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-bold transition disabled:opacity-40",
										title: "Export filtered directory to CSV spreadsheet",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-slate-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export CSV" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handlePrintRoster,
										disabled: filteredMembers.length === 0,
										className: "flex items-center gap-1 px-3 py-1 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-bold transition disabled:opacity-40",
										title: "Print member roster for notice board or gate desk",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5 text-slate-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print Roster" })]
									})]
								})]
							})
						]
					}),
					members.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						icon: UserCheck,
						title: "No members have joined yet.",
						description: "The membership directory is currently empty. Villagers from H. Hosahalli can submit their application using the 'Apply to Join' button above.",
						actionText: "Apply to Join Mandali",
						onAction: onOpenJoin,
						className: "my-6"
					}) : filteredMembers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-12 text-center text-xs text-slate-500 bg-white rounded-2xl border border-slate-200 p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-6 h-6 text-slate-300 mx-auto mb-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-slate-700",
								children: "No members match the selected filter criteria."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-400 mt-1",
								children: "Try resetting the search keyword or status filter to see all members."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setSearch("");
									setStatusFilter("all");
									setRoleFilter("all");
								},
								className: "mt-3 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition",
								children: "Reset All Filters"
							})
						]
					}) : viewMode === "rows" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden sm:grid sm:grid-cols-12 gap-3 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-slate-400 bg-slate-100/60 rounded-xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-span-4",
									children: "Member & ID"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-span-2",
									children: "Visual Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-span-2",
									children: "Role"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-span-2",
									children: "Joining Date"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "col-span-2 text-right",
									children: "Actions"
								})
							]
						}), filteredMembers.map((m) => {
							const initials = m.fullName.split(" ").filter(Boolean).map((n) => n[0]).join("").slice(0, 2).toUpperCase() || "GM";
							const isMe = currentUser && (m.userId === currentUser.uid || m.id === currentUser.uid);
							const effectiveStatus = m.status || "active";
							const memberCode = `GMM-${m.id.slice(0, 8).toUpperCase()}`;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => setSelectedMemberForDetail(m),
								className: `p-3 sm:px-4 sm:py-3 rounded-2xl border transition-all cursor-pointer flex flex-col sm:grid sm:grid-cols-12 gap-3 sm:items-center group ${isMe ? "bg-amber-50/40 border-amber-300 hover:border-amber-400 hover:shadow-md" : "bg-white border-slate-200/90 hover:border-amber-300 hover:shadow-md hover:bg-amber-50/20"}`,
								title: "Click row to view full member details & contact information",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-4 flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative shrink-0",
											children: [m.avatarUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: m.avatarUrl,
												alt: m.fullName,
												referrerPolicy: "no-referrer",
												className: "w-10 h-10 rounded-full object-cover ring-2 ring-amber-300/60"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-10 h-10 rounded-full bg-gradient-to-br from-red-100 to-amber-100 text-red-800 font-bold text-xs flex items-center justify-center ring-2 ring-amber-300/60 shadow-xs",
												children: initials
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${effectiveStatus === "active" ? "bg-emerald-500" : effectiveStatus === "pending" ? "bg-amber-500" : effectiveStatus === "inactive" ? "bg-slate-400" : "bg-rose-500"}` })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "text-xs sm:text-sm font-bold text-slate-900 truncate group-hover:text-red-700 transition",
													children: m.fullName
												}), isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9px] font-black uppercase tracking-wider bg-amber-600 text-white px-1.5 py-0.2 rounded-full",
													children: "You"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-[10px] text-slate-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono",
													children: memberCode
												}), m.villageAddress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "truncate hidden sm:inline text-slate-500",
													children: ["• ", m.villageAddress]
												})]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "col-span-2 flex items-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `inline-flex items-center gap-1.5 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${effectiveStatus === "active" ? "bg-emerald-50 text-emerald-800 border-emerald-300" : effectiveStatus === "pending" ? "bg-amber-50 text-amber-800 border-amber-300" : effectiveStatus === "inactive" ? "bg-slate-100 text-slate-700 border-slate-300" : "bg-rose-50 text-rose-800 border-rose-300"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full ${effectiveStatus === "active" ? "bg-emerald-500 animate-pulse" : effectiveStatus === "pending" ? "bg-amber-500" : effectiveStatus === "inactive" ? "bg-slate-400" : "bg-rose-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "capitalize",
												children: effectiveStatus
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "col-span-2 flex items-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[10px] font-bold px-2 py-0.5 rounded-full ${m.role === "admin" ? "bg-amber-100 text-amber-900 border border-amber-300" : "bg-slate-100 text-slate-700"}`,
											children: m.role === "admin" ? "Committee" : "Member"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-2 text-slate-600 text-[11px] flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3 h-3 text-slate-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: m.joinedAt ? new Date(m.joinedAt).toLocaleDateString([], {
												day: "numeric",
												month: "short",
												year: "numeric"
											}) : "Member"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-2 flex items-center justify-end gap-1.5",
										children: [
											m.isPhonePublic && m.mobileNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: (e) => openDialer(m.mobileNumber, e),
												className: "p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition active:scale-95",
												title: `Open Dialpad for ${m.fullName}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: (e) => openWhatsApp(m.mobileNumber, `Namaskara ${m.fullName}, regarding Shri Ganesh Mitra Mandali H. Hosahalli...`, e),
												className: "p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition active:scale-95",
												title: `WhatsApp ${m.fullName}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5" })
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => {
													e.stopPropagation();
													setSelectedMemberForDetail(m);
												},
												className: "px-2.5 py-1 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-amber-900 border border-amber-300/80 font-bold text-[11px] flex items-center gap-1 transition shadow-2xs",
												title: "Open full member details",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Details" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: (e) => {
													e.stopPropagation();
													setSelectedMemberForQR(m);
												},
												className: "p-1 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-amber-800 transition",
												title: "View Official Event Pass",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-4 h-4" })
											})
										]
									})
								]
							}, m.id);
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5",
						children: filteredMembers.map((m) => {
							const initials = m.fullName.split(" ").filter(Boolean).map((n) => n[0]).join("").slice(0, 2).toUpperCase() || "GM";
							const isMe = currentUser && (m.userId === currentUser.uid || m.id === currentUser.uid);
							const effectiveStatus = m.status || "active";
							const memberCode = `GMM-${m.id.slice(0, 8).toUpperCase()}`;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: () => setSelectedMemberForDetail(m),
								className: `p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between group relative ${isMe ? "bg-amber-50/30 border-amber-400 ring-2 ring-amber-400/30 shadow-xs hover:shadow-md" : "bg-white border-slate-200/90 shadow-2xs hover:border-amber-300 hover:shadow-md"}`,
								title: "Click card to view popup detail",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative shrink-0",
											children: [m.avatarUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: m.avatarUrl,
												alt: m.fullName,
												referrerPolicy: "no-referrer",
												className: "w-12 h-12 rounded-full object-cover ring-2 ring-amber-300/60"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-12 h-12 rounded-full bg-gradient-to-br from-red-100 to-amber-100 text-red-800 font-bold text-sm flex items-center justify-center ring-2 ring-amber-300/60 shadow-xs",
												children: initials
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${effectiveStatus === "active" ? "bg-emerald-500" : effectiveStatus === "pending" ? "bg-amber-500" : effectiveStatus === "inactive" ? "bg-slate-400" : "bg-rose-500"}` })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-sm font-bold text-slate-900 truncate group-hover:text-red-700 transition",
														children: m.fullName
													}), isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[9px] font-black uppercase tracking-wider bg-amber-600 text-white px-1.5 py-0.5 rounded-full shrink-0",
														children: "You"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 mt-0.5 flex-wrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-[9px] font-bold px-1.5 py-0.2 rounded ${m.role === "admin" ? "bg-amber-100 text-amber-900 border border-amber-300" : "bg-slate-100 text-slate-700"}`,
														children: m.role === "admin" ? "Committee" : "Member"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `inline-flex items-center gap-1 text-[9px] font-extrabold px-1.5 py-0.2 rounded border ${effectiveStatus === "active" ? "bg-emerald-50 text-emerald-800 border-emerald-300" : effectiveStatus === "pending" ? "bg-amber-50 text-amber-800 border-amber-300" : effectiveStatus === "inactive" ? "bg-slate-100 text-slate-700 border-slate-300" : "bg-rose-50 text-rose-800 border-rose-300"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.2 h-1.2 rounded-full ${effectiveStatus === "active" ? "bg-emerald-500" : effectiveStatus === "pending" ? "bg-amber-500" : effectiveStatus === "inactive" ? "bg-slate-400" : "bg-rose-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "capitalize",
															children: effectiveStatus
														})]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-mono text-slate-400 block mt-0.5",
													children: memberCode
												})
											]
										})]
									}),
									m.villageAddress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 flex items-center gap-1 truncate mt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 shrink-0 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: m.villageAddress
										})]
									}),
									m.areasOfInterest && m.areasOfInterest.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap gap-1 pt-1.5",
										children: [m.areasOfInterest.slice(0, 2).map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] font-medium bg-amber-50 text-amber-900 px-1.5 py-0.2 rounded border border-amber-200/70",
											children: area
										}, area)), m.areasOfInterest.length > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[9px] text-slate-400 font-mono",
											children: ["+", m.areasOfInterest.length - 2]
										})]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-3 border-t border-slate-100 mt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[10px] text-slate-500 mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1 font-medium",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3 h-3 text-red-600" }),
												"Joined ",
												new Date(m.joinedAt).toLocaleDateString([], {
													month: "short",
													year: "numeric"
												})
											]
										}), m.isPhonePublic && m.mobileNumber ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											onClick: (e) => e.stopPropagation(),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => openDialer(m.mobileNumber, e),
												className: "inline-flex items-center gap-1 text-[10px] font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 px-2 py-0.5 rounded-lg shadow-2xs transition cursor-pointer",
												title: `Open Dialpad for ${m.fullName}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dial" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => openWhatsApp(m.mobileNumber, `Namaskara ${m.fullName}, regarding Shri Ganesh Mitra Mandali H. Hosahalli...`, e),
												className: "inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 active:scale-95 border border-emerald-300 px-2 py-0.5 rounded-lg shadow-2xs transition cursor-pointer",
												title: `WhatsApp ${m.fullName}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-2.5 h-2.5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400 italic text-[9px]",
											children: "Private contact"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 pt-1 border-t border-slate-100/70",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] text-amber-800 font-bold flex items-center gap-1 group-hover:underline",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Detail Popup" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex items-center gap-1",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => {
													e.stopPropagation();
													setSelectedMemberForQR(m);
												},
												className: "p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-bold flex items-center gap-1 transition",
												title: "View Official Event Pass",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-3 h-3 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pass" })]
											})
										})]
									})]
								})]
							}, m.id);
						})
					})
				]
			}),
			activeTab === "activity" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberActivity, {
				members,
				polls,
				issues,
				announcements,
				onNavigate,
				onOpenMemberQR: (m) => setSelectedMemberForQR(m),
				onSharePollToChat: () => onNavigate && onNavigate("chat")
			}),
			activeTab === "approvals" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 bg-amber-50/70 border border-amber-200/90 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-amber-900",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Community Member Governance:" }), " Any member of Ganesh Mitra Mandali can review, verify, and approve new membership requests."] })]
					}), !isLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onOpenAuth,
						className: "px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs self-start sm:self-auto shrink-0 shadow-2xs",
						children: "Sign In to Approve"
					})]
				}), pendingRequests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: UserCheck,
					title: "No pending membership requests.",
					description: "All submitted membership requests have been processed. New applicant requests from H. Hosahalli will appear here for all members to review.",
					actionText: "Invite a Village Member",
					onAction: onOpenJoin,
					className: "my-6"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: pendingRequests.map((req) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 sm:p-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3.5",
							children: [req.photoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: req.photoUrl,
								alt: req.fullName,
								referrerPolicy: "no-referrer",
								className: "w-12 h-12 rounded-full object-cover ring-2 ring-amber-300"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-full bg-red-100 text-red-700 font-bold text-sm flex items-center justify-center",
								children: req.fullName[0]?.toUpperCase()
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-sm font-bold text-slate-900",
											children: req.fullName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] bg-amber-100 text-amber-800 font-semibold px-2 py-0.2 rounded",
											children: "Awaiting Approval"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 pt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-slate-700 font-mono font-bold flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3 h-3 text-slate-400" }),
													"+91 ",
													req.mobileNumber
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => openDialer(req.mobileNumber, e),
												className: "px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white transition flex items-center gap-1 shadow-2xs cursor-pointer",
												title: "Open Dialpad",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dial" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => openWhatsApp(req.mobileNumber, `Namaskara ${req.fullName}, regarding your membership application for Shri Ganesh Mitra Mandali, H. Hosahalli...`, e),
												className: "px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-50 hover:bg-emerald-100 active:scale-95 text-emerald-800 border border-emerald-300 transition flex items-center gap-1 shadow-2xs cursor-pointer",
												title: "WhatsApp Applicant",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-2.5 h-2.5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
											})
										]
									}),
									req.villageAddress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-slate-400" }), req.villageAddress]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] text-slate-400 block pt-1",
										children: ["Applied: ", new Date(req.createdAt).toLocaleString()]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2 self-end sm:self-center",
							children: isLoggedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setRejectingReq(req),
								disabled: isProcessingId === req.id,
								className: "px-3.5 py-1.5 rounded-xl border border-slate-300 text-slate-700 hover:text-red-700 hover:bg-red-50 text-xs font-semibold flex items-center gap-1 transition disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reject" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => handleApprove(req),
								disabled: isProcessingId === req.id,
								className: "px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 transition shadow-xs disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isProcessingId === req.id ? "Approving..." : "Approve Member" })]
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: onOpenAuth,
								className: "px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign In to Approve" })]
							})
						})]
					}, req.id))
				})]
			}),
			rejectingReq && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-2xl bg-white shadow-2xl p-5 border border-slate-200 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold text-slate-900",
							children: "Reject Membership Request"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-slate-500",
							children: [
								"Applicant: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rejectingReq.fullName }),
								". Please enter the reason for rejection:"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: rejectReason,
							onChange: (e) => setRejectReason(e.target.value),
							placeholder: "e.g. Applicant information could not be verified in H. Hosahalli...",
							className: "w-full text-xs p-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setRejectingReq(null),
								className: "w-1/2 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: handleConfirmReject,
								disabled: isProcessingId === rejectingReq.id,
								className: "w-1/2 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 shadow-2xs disabled:opacity-50",
								children: isProcessingId === rejectingReq.id ? "Rejecting..." : "Confirm Reject"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberDetailModal, {
				isOpen: !!selectedMemberForDetail,
				member: selectedMemberForDetail,
				onClose: () => setSelectedMemberForDetail(null),
				onOpenQRPass: (m) => setSelectedMemberForQR(m),
				onEditProfile: () => setShowEditModal(true),
				onExitMandali: () => setShowExitModal(true),
				onNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberQRModal, {
				member: selectedMemberForQR,
				onClose: () => setSelectedMemberForQR(null)
			}),
			showVerifierModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventQRVerifierModal, {
				members,
				onClose: () => setShowVerifierModal(false),
				onSelectMemberPass: (m) => {
					setShowVerifierModal(false);
					setSelectedMemberForQR(m);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExitMandaliModal, {
				isOpen: showExitModal,
				onClose: () => setShowExitModal(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditMemberProfileModal, {
				isOpen: showEditModal,
				onClose: () => setShowEditModal(false),
				initialProfile: myMemberProfile
			})
		]
	});
};
//#endregion
//#region src/services/storageService.ts
var app = !getApps().length ? initializeApp(firebase_applet_config_default) : getApp();
var storage = getStorage(app, firebase_applet_config_default.storageBucket ? `gs://${firebase_applet_config_default.storageBucket}` : void 0);
var ALLOWED_IMAGE_MIME_TYPES = [
	"image/jpeg",
	"image/jpg",
	"image/png",
	"image/webp",
	"image/heic",
	"image/heif",
	"image/gif",
	"image/bmp"
];
var ALLOWED_VIDEO_MIME_TYPES = [
	"video/mp4",
	"video/webm",
	"video/quicktime",
	"video/3gpp",
	"video/3gp",
	"video/x-matroska",
	"video/avi",
	"video/mpeg",
	"video/m4v"
];
var ALLOWED_AUDIO_MIME_TYPES = [
	"audio/webm",
	"audio/webm;codecs=opus",
	"audio/ogg",
	"audio/ogg;codecs=opus",
	"audio/mp4",
	"audio/mpeg",
	"audio/mp3",
	"audio/wav",
	"audio/wave",
	"audio/x-wav",
	"audio/aac",
	"audio/m4a",
	"audio/x-m4a"
];
var MAX_IMAGE_SIZE_BYTES = 10485760;
var MAX_VIDEO_SIZE_BYTES = 31457280;
/**
* Formats byte count into a readable string (e.g. "4.2 MB")
*/
function formatFileSize(bytes) {
	if (bytes <= 0) return "0 B";
	const k = 1024;
	const sizes = [
		"B",
		"KB",
		"MB",
		"GB"
	];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}
/**
* Sanitizes filename to prevent directory traversal and injection attacks
*/
function sanitizeFileName(name) {
	return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}
/**
* Validates a file against allowed formats (JPEG, PNG, MP4) and maximum size limits.
*
* @param file - File object to validate
* @returns FileValidationResult with validation flag, media category, and human-readable error if rejected.
*/
function validateFile(file) {
	if (!file) return {
		isValid: false,
		error: "No file was provided."
	};
	const rawExt = file.name ? file.name.split(".").pop()?.toLowerCase() || "" : "";
	const mimeType = (file.type || "").toLowerCase();
	const isImageMime = mimeType.startsWith("image/") || ALLOWED_IMAGE_MIME_TYPES.includes(mimeType);
	const isVideoMime = mimeType.startsWith("video/") || ALLOWED_VIDEO_MIME_TYPES.includes(mimeType);
	const isAudioMime = mimeType.startsWith("audio/") || ALLOWED_AUDIO_MIME_TYPES.some((t) => mimeType.startsWith(t.split(";")[0]));
	const isImageExt = [
		"jpg",
		"jpeg",
		"png",
		"webp",
		"heic",
		"heif",
		"gif",
		"bmp"
	].includes(rawExt);
	const isVideoExt = [
		"mp4",
		"webm",
		"mov",
		"3gp",
		"mkv",
		"avi",
		"m4v"
	].includes(rawExt);
	const isAudioExt = [
		"webm",
		"ogg",
		"mp3",
		"wav",
		"m4a",
		"aac"
	].includes(rawExt);
	const isImage = isImageMime || isImageExt;
	const isVideo = isVideoMime || isVideoExt;
	const isAudio = isAudioMime || isAudioExt;
	if (!isImage && !isVideo && !isAudio) return {
		isValid: false,
		error: "Unsupported file format. Please select an image (JPEG, PNG, WEBP), video (MP4), or audio file."
	};
	if (isImage) {
		if (file.size > 10485760) return {
			isValid: false,
			error: `Image exceeds maximum allowed size of 10 MB (file is ${formatFileSize(file.size)}).`
		};
		return {
			isValid: true,
			mediaType: "image",
			fileSizeFormatted: formatFileSize(file.size)
		};
	}
	if (isVideo) {
		if (file.size > 31457280) return {
			isValid: false,
			error: `Video exceeds maximum allowed size of 30 MB (file is ${formatFileSize(file.size)}).`
		};
		return {
			isValid: true,
			mediaType: "video",
			fileSizeFormatted: formatFileSize(file.size)
		};
	}
	if (isAudio) {
		if (file.size > 26214400) return {
			isValid: false,
			error: `Audio recording exceeds maximum allowed size of 25 MB (file is ${formatFileSize(file.size)}).`
		};
		return {
			isValid: true,
			mediaType: "audio",
			fileSizeFormatted: formatFileSize(file.size)
		};
	}
	return {
		isValid: false,
		error: "File could not be validated."
	};
}
/**
* Backward-compatible alias for validateFile
*/
var validateMediaFile = validateFile;
/**
* Compresses an image client-side before upload to optimize storage and speed
*/
async function compressImage(file, maxDimension = 900, quality = .65) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = reject;
		reader.onload = (e) => {
			const img = new Image();
			img.onerror = reject;
			img.onload = () => {
				let { width, height } = img;
				if (width > maxDimension || height > maxDimension) {
					if (width > height) {
						height = Math.round(height * maxDimension / width);
						width = maxDimension;
					} else {
						width = Math.round(width * maxDimension / height);
						height = maxDimension;
					}
				}
				const canvas = document.createElement("canvas");
				canvas.width = width;
				canvas.height = height;
				const ctx = canvas.getContext("2d");
				if (!ctx) return resolve(file);
				ctx.drawImage(img, 0, 0, width, height);
				canvas.toBlob((blob) => {
					if (blob) {
						if (blob.size > 256e3 && quality > .4) compressImage(blob, Math.min(width, 650), quality - .2).then(resolve).catch(() => resolve(blob));
						else resolve(blob);
					} else resolve(file);
				}, "image/jpeg", quality);
			};
			img.src = e.target?.result;
		};
		reader.readAsDataURL(file);
	});
}
/**
* Uploads a validated file to Firebase Storage.
*
* @param file - File object to upload
* @param destinationFolderOrPath - Storage destination folder (e.g. 'chat_media/userId') or full path
* @param onProgress - Optional callback receiving progress percentage (0 - 100)
* @returns UploadResult containing downloadUrl, storagePath, storageRef, fileName, mediaType, and fileSize
*/
async function uploadFile(file, destinationFolderOrPath = "uploads", onProgress) {
	const validation = validateFile(file);
	if (!validation.isValid || !validation.mediaType) throw new Error(validation.error || "Invalid file format or size limit exceeded.");
	await ensureAuth();
	const safeName = sanitizeFileName(file.name);
	const ext = safeName.split(".").pop() || (validation.mediaType === "image" ? "jpg" : "mp4");
	const storagePath = destinationFolderOrPath.includes(".") ? destinationFolderOrPath : `${destinationFolderOrPath.replace(/\/$/, "")}/${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`;
	const storageRef = ref(storage, storagePath);
	let payload = file;
	if (validation.mediaType === "image") try {
		payload = await compressImage(file, 900, .65);
	} catch {
		payload = file;
	}
	try {
		const contentType = file.type || (validation.mediaType === "image" ? "image/jpeg" : "video/mp4");
		const uploadTask = uploadBytesResumable(storageRef, payload, {
			contentType,
			customMetadata: {
				originalName: safeName,
				mediaType: validation.mediaType,
				uploadedAt: (/* @__PURE__ */ new Date()).toISOString()
			}
		});
		return await new Promise((resolve, reject) => {
			uploadTask.on("state_changed", (snapshot) => {
				const progress = snapshot.totalBytes > 0 ? Math.round(snapshot.bytesTransferred / snapshot.totalBytes * 100) : 0;
				if (onProgress) onProgress(progress);
			}, async (error) => {
				try {
					const reader = new FileReader();
					reader.onload = (e) => {
						if (onProgress) onProgress(100);
						resolve({
							downloadUrl: e.target?.result,
							storagePath,
							storageRef,
							fileName: safeName,
							mediaType: validation.mediaType,
							fileSize: payload.size
						});
					};
					reader.onerror = () => reject(error);
					reader.readAsDataURL(payload);
				} catch {
					reject(error);
				}
			}, async () => {
				try {
					const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
					if (onProgress) onProgress(100);
					resolve({
						downloadUrl,
						storagePath,
						storageRef,
						fileName: safeName,
						mediaType: validation.mediaType,
						fileSize: payload.size
					});
				} catch {
					const reader = new FileReader();
					reader.onload = (e) => {
						if (onProgress) onProgress(100);
						resolve({
							downloadUrl: e.target?.result,
							storagePath,
							storageRef,
							fileName: safeName,
							mediaType: validation.mediaType,
							fileSize: payload.size
						});
					};
					reader.onerror = (readErr) => reject(readErr);
					reader.readAsDataURL(payload);
				}
			});
		});
	} catch {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = (e) => {
				if (onProgress) onProgress(100);
				resolve({
					downloadUrl: e.target?.result,
					storagePath,
					storageRef,
					fileName: safeName,
					mediaType: validation.mediaType,
					fileSize: payload.size
				});
			};
			reader.onerror = reject;
			reader.readAsDataURL(payload);
		});
	}
}
/**
* Helper for chat attachments (photos, videos)
*/
async function uploadChatMedia(file, userId, onProgress) {
	return uploadFile(file, `chat_media/${userId}`, onProgress);
}
/**
* Uploads a recorded voice message audio Blob to Firebase Storage.
* Utilizes the MediaRecorder output and handles storage pathing, content-type detection,
* custom duration metadata, and resilient base64 fallback.
*
* @param audioBlob - Recorded audio Blob from MediaRecorder
* @param userId - ID of the sender for path organization
* @param durationSeconds - Length of the audio recording in seconds
* @param onProgress - Optional callback for upload progress (0-100)
*/
async function uploadAudioBlob(audioBlob, userId, durationSeconds, onProgress) {
	if (!audioBlob || audioBlob.size === 0) throw new Error("Recorded audio is empty.");
	if (audioBlob.size > 26214400) throw new Error(`Audio recording exceeds maximum allowed size of 25 MB (size: ${formatFileSize(audioBlob.size)}).`);
	await ensureAuth();
	const mimeType = audioBlob.type || "audio/webm";
	let ext = "webm";
	if (mimeType.includes("mp4")) ext = "m4a";
	else if (mimeType.includes("ogg")) ext = "ogg";
	else if (mimeType.includes("wav")) ext = "wav";
	else if (mimeType.includes("mp3") || mimeType.includes("mpeg")) ext = "mp3";
	const fileName = `voice_note_${Date.now()}.${ext}`;
	const storagePath = `chat_audio/${userId}/${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`;
	const storageRef = ref(storage, storagePath);
	try {
		const uploadTask = uploadBytesResumable(storageRef, audioBlob, {
			contentType: mimeType,
			customMetadata: {
				originalName: fileName,
				mediaType: "audio",
				duration: (durationSeconds || 0).toString(),
				uploadedAt: (/* @__PURE__ */ new Date()).toISOString()
			}
		});
		return await new Promise((resolve, reject) => {
			uploadTask.on("state_changed", (snapshot) => {
				const progress = snapshot.totalBytes > 0 ? Math.round(snapshot.bytesTransferred / snapshot.totalBytes * 100) : 0;
				if (onProgress) onProgress(progress);
			}, (error) => {
				const reader = new FileReader();
				reader.onload = (e) => {
					if (onProgress) onProgress(100);
					resolve({
						downloadUrl: e.target?.result,
						storagePath,
						storageRef,
						fileName,
						mediaType: "audio",
						fileSize: audioBlob.size,
						duration: durationSeconds
					});
				};
				reader.onerror = () => reject(error);
				reader.readAsDataURL(audioBlob);
			}, async () => {
				try {
					const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
					if (onProgress) onProgress(100);
					resolve({
						downloadUrl,
						storagePath,
						storageRef,
						fileName,
						mediaType: "audio",
						fileSize: audioBlob.size,
						duration: durationSeconds
					});
				} catch {
					const reader = new FileReader();
					reader.onload = (e) => {
						resolve({
							downloadUrl: e.target?.result,
							storagePath,
							storageRef,
							fileName,
							mediaType: "audio",
							fileSize: audioBlob.size,
							duration: durationSeconds
						});
					};
					reader.onerror = (readErr) => reject(readErr);
					reader.readAsDataURL(audioBlob);
				}
			});
		});
	} catch {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = (e) => {
				if (onProgress) onProgress(100);
				resolve({
					downloadUrl: e.target?.result,
					storagePath,
					storageRef,
					fileName,
					mediaType: "audio",
					fileSize: audioBlob.size,
					duration: durationSeconds
				});
			};
			reader.onerror = reject;
			reader.readAsDataURL(audioBlob);
		});
	}
}
//#endregion
//#region src/components/MediaViewer.tsx
var MediaViewer = ({ media, currentMedia: propCurrentMedia, allMedia = [], onClose, onSelectMedia }) => {
	const activeMedia = media || propCurrentMedia;
	const [scale, setScale] = (0, import_react.useState)(1);
	const [rotation, setRotation] = (0, import_react.useState)(0);
	const [position, setPosition] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [isDragging, setIsDragging] = (0, import_react.useState)(false);
	const [dragStart, setDragStart] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const [isPlaying, setIsPlaying] = (0, import_react.useState)(true);
	const [currentTime, setCurrentTime] = (0, import_react.useState)(0);
	const [duration, setDuration] = (0, import_react.useState)(0);
	const [isMuted, setIsMuted] = (0, import_react.useState)(false);
	const [volume, setVolume] = (0, import_react.useState)(1);
	const [playbackSpeed, setPlaybackSpeed] = (0, import_react.useState)(1);
	const [showSpeedMenu, setShowSpeedMenu] = (0, import_react.useState)(false);
	const [isDomFullscreen, setIsDomFullscreen] = (0, import_react.useState)(false);
	const containerRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	const lastTapRef = (0, import_react.useRef)(0);
	const currentIndex = activeMedia ? allMedia.findIndex((m) => m.url === activeMedia.url) : -1;
	const hasPrev = currentIndex > 0;
	const hasNext = currentIndex >= 0 && currentIndex < allMedia.length - 1;
	(0, import_react.useEffect)(() => {
		setScale(1);
		setRotation(0);
		setPosition({
			x: 0,
			y: 0
		});
		setIsPlaying(true);
		setCurrentTime(0);
		setShowSpeedMenu(false);
	}, [activeMedia?.url]);
	const toggleDomFullscreen = async () => {
		try {
			if (!document.fullscreenElement) {
				if (containerRef.current?.requestFullscreen) {
					await containerRef.current.requestFullscreen();
					setIsDomFullscreen(true);
				}
			} else if (document.exitFullscreen) {
				await document.exitFullscreen();
				setIsDomFullscreen(false);
			}
		} catch {}
	};
	(0, import_react.useEffect)(() => {
		const handleFullscreenChange = () => {
			setIsDomFullscreen(!!document.fullscreenElement);
		};
		document.addEventListener("fullscreenchange", handleFullscreenChange);
		return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
	}, []);
	const handleZoomIn = () => {
		setScale((prev) => Math.min(prev + .5, 4));
	};
	const handleZoomOut = () => {
		setScale((prev) => {
			const next = Math.max(prev - .5, .5);
			if (next <= 1) setPosition({
				x: 0,
				y: 0
			});
			return next;
		});
	};
	const handleResetZoom = () => {
		setScale(1);
		setRotation(0);
		setPosition({
			x: 0,
			y: 0
		});
	};
	const handleRotate = () => {
		setRotation((prev) => (prev + 90) % 360);
	};
	const handleDoubleTap = (e) => {
		e.stopPropagation();
		if (scale > 1) handleResetZoom();
		else setScale(2.5);
	};
	const handleWheel = (e) => {
		e.preventDefault();
		if (e.deltaY < 0) setScale((prev) => Math.min(prev + .25, 4));
		else setScale((prev) => {
			const next = Math.max(prev - .25, .5);
			if (next <= 1) setPosition({
				x: 0,
				y: 0
			});
			return next;
		});
	};
	const handleMouseDown = (e) => {
		if (scale <= 1) return;
		setIsDragging(true);
		setDragStart({
			x: e.clientX - position.x,
			y: e.clientY - position.y
		});
	};
	const handleMouseMove = (e) => {
		if (!isDragging || scale <= 1) return;
		setPosition({
			x: e.clientX - dragStart.x,
			y: e.clientY - dragStart.y
		});
	};
	const handleMouseUp = () => {
		setIsDragging(false);
	};
	const touchStartRef = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const touchDistanceRef = (0, import_react.useRef)(null);
	const handleTouchStart = (e) => {
		if (e.touches.length === 1) {
			const now = Date.now();
			if (now - lastTapRef.current < 300) handleDoubleTap(e);
			lastTapRef.current = now;
			if (scale > 1) {
				setIsDragging(true);
				touchStartRef.current = {
					x: e.touches[0].clientX - position.x,
					y: e.touches[0].clientY - position.y
				};
			}
		} else if (e.touches.length === 2) {
			const dx = e.touches[0].clientX - e.touches[1].clientX;
			const dy = e.touches[0].clientY - e.touches[1].clientY;
			touchDistanceRef.current = Math.hypot(dx, dy);
		}
	};
	const handleTouchMove = (e) => {
		if (e.touches.length === 1 && isDragging && scale > 1) setPosition({
			x: e.touches[0].clientX - touchStartRef.current.x,
			y: e.touches[0].clientY - touchStartRef.current.y
		});
		else if (e.touches.length === 2 && touchDistanceRef.current !== null) {
			const dx = e.touches[0].clientX - e.touches[1].clientX;
			const dy = e.touches[0].clientY - e.touches[1].clientY;
			const newDist = Math.hypot(dx, dy);
			const ratio = newDist / touchDistanceRef.current;
			setScale((prev) => {
				const next = Math.min(Math.max(prev * (ratio > 1 ? 1.03 : .97), .5), 4);
				if (next <= 1) setPosition({
					x: 0,
					y: 0
				});
				return next;
			});
			touchDistanceRef.current = newDist;
		}
	};
	const handleTouchEnd = () => {
		setIsDragging(false);
		touchDistanceRef.current = null;
	};
	const handlePrev = (0, import_react.useCallback)(() => {
		if (hasPrev && onSelectMedia) onSelectMedia(allMedia[currentIndex - 1]);
	}, [
		hasPrev,
		onSelectMedia,
		allMedia,
		currentIndex
	]);
	const handleNext = (0, import_react.useCallback)(() => {
		if (hasNext && onSelectMedia) onSelectMedia(allMedia[currentIndex + 1]);
	}, [
		hasNext,
		onSelectMedia,
		allMedia,
		currentIndex
	]);
	const togglePlayPause = () => {
		if (!videoRef.current) return;
		if (videoRef.current.paused) {
			videoRef.current.play();
			setIsPlaying(true);
		} else {
			videoRef.current.pause();
			setIsPlaying(false);
		}
	};
	const toggleMute = () => {
		if (!videoRef.current) return;
		const nextMuted = !isMuted;
		videoRef.current.muted = nextMuted;
		setIsMuted(nextMuted);
	};
	const handleVolumeChange = (newVol) => {
		if (!videoRef.current) return;
		videoRef.current.volume = newVol;
		setVolume(newVol);
		if (newVol === 0) {
			videoRef.current.muted = true;
			setIsMuted(true);
		} else if (isMuted) {
			videoRef.current.muted = false;
			setIsMuted(false);
		}
	};
	const handleSeek = (e) => {
		const time = parseFloat(e.target.value);
		if (videoRef.current) {
			videoRef.current.currentTime = time;
			setCurrentTime(time);
		}
	};
	const handleSpeedSelect = (speed) => {
		if (videoRef.current) {
			videoRef.current.playbackRate = speed;
			setPlaybackSpeed(speed);
			setShowSpeedMenu(false);
		}
	};
	const formatTime = (seconds) => {
		if (isNaN(seconds) || seconds < 0) return "00:00";
		const mins = Math.floor(seconds / 60);
		const secs = Math.floor(seconds % 60);
		return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
	};
	(0, import_react.useEffect)(() => {
		const handleKeyDown = (e) => {
			if (e.key === "Escape") onClose();
			else if (e.key === "ArrowLeft") handlePrev();
			else if (e.key === "ArrowRight") handleNext();
			else if (e.key === "+" || e.key === "=") handleZoomIn();
			else if (e.key === "-") handleZoomOut();
			else if (e.key === "0") handleResetZoom();
			else if (e.key === " " && activeMedia?.type === "video") {
				e.preventDefault();
				togglePlayPause();
			} else if (e.key === "m" || e.key === "M") toggleMute();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [
		onClose,
		handlePrev,
		handleNext,
		activeMedia?.type,
		isPlaying,
		isMuted
	]);
	const handleDownload = async () => {
		if (!activeMedia) return;
		try {
			const blob = await (await fetch(activeMedia.url)).blob();
			const blobUrl = window.URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = blobUrl;
			a.download = activeMedia.fileName || `ganesh-mandali-${activeMedia.type}-${Date.now()}.${activeMedia.type === "video" ? "mp4" : "jpg"}`;
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			window.URL.revokeObjectURL(blobUrl);
		} catch {
			window.open(activeMedia.url, "_blank");
		}
	};
	if (!activeMedia) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		className: "fixed inset-0 z-50 flex flex-col bg-black/95 text-white select-none backdrop-blur-md animate-in fade-in duration-200 overflow-hidden",
		onWheel: handleWheel,
		onMouseUp: handleMouseUp,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative z-20 flex items-center justify-between px-3 sm:px-6 py-3 bg-gradient-to-b from-black/80 via-black/50 to-transparent",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 truncate max-w-[50%] sm:max-w-[65%]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30",
						children: activeMedia.type === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "truncate text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-xs sm:text-sm font-bold text-white truncate flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeMedia.senderName || "Mandali Media" }), allMedia.length > 1 && currentIndex >= 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-white/10 text-amber-300",
								children: [
									currentIndex + 1,
									" / ",
									allMedia.length
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] sm:text-xs text-slate-400 truncate",
							children: activeMedia.caption || activeMedia.fileName || (activeMedia.createdAt ? new Date(activeMedia.createdAt).toLocaleString([], {
								dateStyle: "medium",
								timeStyle: "short"
							}) : "Ganesh Mitra Mandali")
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 sm:gap-2 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center bg-white/10 rounded-xl p-0.5 border border-white/15",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleZoomOut,
									disabled: scale <= .5,
									className: "p-1.5 sm:p-2 rounded-lg hover:bg-white/15 disabled:opacity-30 transition active:scale-95",
									title: "Zoom Out (-)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "w-4 h-4 sm:w-4.5 sm:h-4.5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									onClick: handleResetZoom,
									className: "px-1.5 text-[11px] sm:text-xs font-mono font-medium text-amber-300 cursor-pointer hover:underline",
									title: "Click to reset zoom (0)",
									children: [Math.round(scale * 100), "%"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleZoomIn,
									disabled: scale >= 4,
									className: "p-1.5 sm:p-2 rounded-lg hover:bg-white/15 disabled:opacity-30 transition active:scale-95",
									title: "Zoom In (+)",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-4 h-4 sm:w-4.5 sm:h-4.5" })
								})
							]
						}),
						scale !== 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleResetZoom,
							className: "p-1.5 sm:p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 transition text-xs flex items-center gap-1",
							title: "Reset 100%",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "1x"
							})]
						}),
						activeMedia.type === "image" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleRotate,
							className: "p-1.5 sm:p-2 rounded-xl bg-white/10 hover:bg-white/20 transition border border-white/10",
							title: "Rotate 90° Clockwise",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "w-4 h-4 sm:w-4.5 sm:h-4.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: handleDownload,
							className: "p-1.5 sm:p-2 rounded-xl bg-white/10 hover:bg-white/20 transition border border-white/10",
							title: "Download Media",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4 sm:w-4.5 sm:h-4.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: toggleDomFullscreen,
							className: "p-1.5 sm:p-2 rounded-xl bg-white/10 hover:bg-white/20 transition border border-white/10 hidden sm:inline-flex",
							title: isDomFullscreen ? "Exit Fullscreen" : "Enter Fullscreen",
							children: isDomFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "w-4 h-4 sm:w-4.5 sm:h-4.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-4 h-4 sm:w-4.5 sm:h-4.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onClose,
							className: "p-1.5 sm:p-2 rounded-xl bg-red-600/80 hover:bg-red-600 text-white transition active:scale-95 shadow-md ml-1",
							title: "Close Viewer (Esc)",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative flex-1 flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing p-2 sm:p-6",
				onMouseDown: handleMouseDown,
				onMouseMove: handleMouseMove,
				onTouchStart: handleTouchStart,
				onTouchMove: handleTouchMove,
				onTouchEnd: handleTouchEnd,
				onDoubleClick: handleDoubleTap,
				children: [
					hasPrev && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: (e) => {
							e.stopPropagation();
							handlePrev();
						},
						className: "absolute left-2 sm:left-6 z-30 p-2 sm:p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 shadow-xl backdrop-blur-sm transition-transform active:scale-90 hover:scale-105",
						title: "Previous (Left Arrow)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-6 h-6 sm:w-7 sm:h-7" })
					}),
					hasNext && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: (e) => {
							e.stopPropagation();
							handleNext();
						},
						className: "absolute right-2 sm:right-6 z-30 p-2 sm:p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 shadow-xl backdrop-blur-sm transition-transform active:scale-90 hover:scale-105",
						title: "Next (Right Arrow)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-6 h-6 sm:w-7 sm:h-7" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative max-w-full max-h-full flex items-center justify-center transition-transform duration-75 ease-out",
						style: {
							transform: `translate(${position.x}px, ${position.y}px) scale(${scale}) rotate(${rotation}deg)`,
							transformOrigin: "center center"
						},
						children: activeMedia.type === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: activeMedia.url,
							alt: activeMedia.caption || "Mandali Photo",
							referrerPolicy: "no-referrer",
							draggable: false,
							className: "max-w-[92vw] max-h-[78vh] sm:max-h-[82vh] object-contain rounded-lg shadow-2xl pointer-events-auto"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative max-w-[92vw] max-h-[75vh] flex items-center justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								ref: videoRef,
								src: activeMedia.url,
								autoPlay: true,
								playsInline: true,
								loop: true,
								onTimeUpdate: () => {
									if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
								},
								onLoadedMetadata: () => {
									if (videoRef.current) {
										setDuration(videoRef.current.duration);
										videoRef.current.volume = volume;
										videoRef.current.muted = isMuted;
									}
								},
								onPlay: () => setIsPlaying(true),
								onPause: () => setIsPlaying(false),
								onClick: togglePlayPause,
								className: "max-w-[92vw] max-h-[75vh] sm:max-h-[80vh] rounded-lg shadow-2xl bg-black cursor-pointer"
							}), !isPlaying && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: togglePlayPause,
								className: "absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/60 text-white flex items-center justify-center border-2 border-white/40 shadow-2xl backdrop-blur-xs transition hover:scale-110 active:scale-95",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-8 h-8 sm:w-10 sm:h-10 fill-white text-white translate-x-0.5" })
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "relative z-20 px-3 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-t from-black/90 via-black/70 to-transparent",
				children: activeMedia.type === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl mx-auto space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 sm:gap-3 text-xs font-mono text-slate-300",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-10 text-right",
								children: formatTime(currentTime)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: "0",
								max: duration || 100,
								step: "0.1",
								value: currentTime,
								onChange: handleSeek,
								className: "flex-1 h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-red-600 focus:outline-hidden"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-10",
								children: formatTime(duration)
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs sm:text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 sm:gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: togglePlayPause,
								className: "p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition active:scale-95",
								title: isPlaying ? "Pause (Space)" : "Play (Space)",
								children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4 sm:w-5 sm:h-5 fill-white text-white" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 sm:w-5 sm:h-5 fill-white text-white" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 bg-white/10 rounded-xl px-2.5 py-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: toggleMute,
									className: "p-1 hover:text-amber-400 transition",
									title: isMuted ? "Unmute (M)" : "Mute (M)",
									children: isMuted || volume === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-red-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-white" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: "0",
									max: "1",
									step: "0.05",
									value: isMuted ? 0 : volume,
									onChange: (e) => handleVolumeChange(parseFloat(e.target.value)),
									className: "w-14 sm:w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-400 focus:outline-hidden"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setShowSpeedMenu(!showSpeedMenu),
									className: "px-2 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold text-slate-200 flex items-center gap-1 transition",
									title: "Playback Speed",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersVertical, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [playbackSpeed, "x"] })]
								}), showSpeedMenu && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute bottom-9 right-0 bg-slate-900 border border-slate-700 rounded-xl p-1 shadow-2xl flex flex-col gap-0.5 min-w-20 z-40",
									children: [
										.5,
										.75,
										1,
										1.25,
										1.5,
										2
									].map((spd) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleSpeedSelect(spd),
										className: `px-3 py-1 text-xs rounded-lg text-left transition ${playbackSpeed === spd ? "bg-red-600 text-white font-bold" : "text-slate-300 hover:bg-white/10"}`,
										children: [spd, "x"]
									}, spd))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline-block text-[11px] text-slate-400 px-2 py-0.5 rounded-full bg-white/5",
								children: "Double-tap to zoom"
							})]
						})]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md mx-auto flex items-center justify-between gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1.5 sm:gap-2",
						children: [
							1,
							1.5,
							2,
							3
						].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => {
								setScale(preset);
								if (preset === 1) setPosition({
									x: 0,
									y: 0
								});
							},
							className: `px-2.5 py-1 rounded-lg text-xs font-semibold transition ${scale === preset ? "bg-amber-400 text-slate-950 shadow-xs" : "bg-white/10 text-white hover:bg-white/20"}`,
							children: [preset * 100, "%"]
						}, preset))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-[11px] text-slate-400 hidden sm:flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Scroll or pinch to zoom" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Drag to pan" })
						]
					})]
				})
			})
		]
	});
};
//#endregion
//#region src/components/ConfirmModal.tsx
var ConfirmModal = ({ isOpen, title, message, confirmLabel = "Confirm", cancelLabel = "Cancel", isDestructive = false, onConfirm, onCancel }) => {
	if (!isOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden p-6 space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `p-3 rounded-2xl shrink-0 ${isDestructive ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-800"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-6 h-6" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-extrabold text-slate-900 leading-snug",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-600 leading-relaxed",
						children: message
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onCancel,
					className: "px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition active:scale-95 flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cancelLabel })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						onConfirm();
						onCancel();
					},
					className: `px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm transition active:scale-95 flex items-center gap-1.5 ${isDestructive ? "bg-rose-600 hover:bg-rose-700" : "bg-amber-600 hover:bg-amber-700"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: confirmLabel })]
				})]
			})]
		})
	});
};
//#endregion
//#region src/components/AudioMessagePlayer.tsx
var activeAudioElement = null;
var listeners = /* @__PURE__ */ new Set();
function notifyAudioStarted(current) {
	if (activeAudioElement && activeAudioElement !== current) {
		activeAudioElement.pause();
		listeners.forEach((fn) => fn());
	}
	activeAudioElement = current;
}
var WAVEFORM_BARS = [
	30,
	45,
	70,
	85,
	40,
	25,
	60,
	95,
	80,
	50,
	75,
	100,
	65,
	40,
	85,
	90,
	45,
	60,
	80,
	70,
	35,
	55,
	90,
	75,
	40,
	60,
	85,
	50,
	30,
	70,
	40,
	20
];
var AudioMessagePlayer = ({ audioUrl, duration: initialDuration = 0, isSender = false }) => {
	const audioRef = (0, import_react.useRef)(null);
	const [isPlaying, setIsPlaying] = (0, import_react.useState)(false);
	const [currentTime, setCurrentTime] = (0, import_react.useState)(0);
	const [duration, setDuration] = (0, import_react.useState)(initialDuration || 0);
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const [playbackRate, setPlaybackRate] = (0, import_react.useState)(1);
	const [hasError, setHasError] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const handleOtherPlay = () => {
			if (audioRef.current && audioRef.current !== activeAudioElement) setIsPlaying(false);
		};
		listeners.add(handleOtherPlay);
		return () => {
			listeners.delete(handleOtherPlay);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const audio = audioRef.current;
		if (!audio) return;
		const onLoadedMetadata = () => {
			if (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration)) setDuration(audio.duration);
			setIsLoading(false);
		};
		const onTimeUpdate = () => {
			setCurrentTime(audio.currentTime);
			if (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration)) setDuration(audio.duration);
		};
		const onEnded = () => {
			setIsPlaying(false);
			setCurrentTime(0);
		};
		const onError = () => {
			setHasError(true);
			setIsLoading(false);
			setIsPlaying(false);
		};
		audio.addEventListener("loadedmetadata", onLoadedMetadata);
		audio.addEventListener("timeupdate", onTimeUpdate);
		audio.addEventListener("ended", onEnded);
		audio.addEventListener("error", onError);
		return () => {
			audio.removeEventListener("loadedmetadata", onLoadedMetadata);
			audio.removeEventListener("timeupdate", onTimeUpdate);
			audio.removeEventListener("ended", onEnded);
			audio.removeEventListener("error", onError);
		};
	}, [audioUrl]);
	const togglePlay = (0, import_react.useCallback)(async () => {
		const audio = audioRef.current;
		if (!audio) return;
		if (isPlaying) {
			audio.pause();
			setIsPlaying(false);
		} else {
			setHasError(false);
			setIsLoading(true);
			notifyAudioStarted(audio);
			try {
				await audio.play();
				setIsPlaying(true);
			} catch (err) {
				if (err instanceof Error && (err.name === "AbortError" || err.name === "NotAllowedError")) {
					setIsPlaying(false);
					return;
				}
				setHasError(true);
			} finally {
				setIsLoading(false);
			}
		}
	}, [isPlaying]);
	const handleSeek = (index) => {
		const audio = audioRef.current;
		if (!audio) return;
		const effectiveDuration = duration || 1;
		const targetTime = index / WAVEFORM_BARS.length * effectiveDuration;
		audio.currentTime = targetTime;
		setCurrentTime(targetTime);
	};
	const cycleSpeed = () => {
		const audio = audioRef.current;
		if (!audio) return;
		const nextRate = playbackRate === 1 ? 1.5 : playbackRate === 1.5 ? 2 : 1;
		audio.playbackRate = nextRate;
		setPlaybackRate(nextRate);
	};
	const formatTime = (secs) => {
		if (!secs || isNaN(secs) || !isFinite(secs)) return "0:00";
		const m = Math.floor(secs / 60);
		const s = Math.floor(secs % 60);
		return `${m}:${s < 10 ? "0" : ""}${s}`;
	};
	const progress = duration > 0 ? currentTime / duration : 0;
	const activeBarIndex = Math.floor(progress * WAVEFORM_BARS.length);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex items-center gap-2.5 sm:gap-3 py-1.5 px-2 rounded-2xl select-none transition-all ${isSender ? "bg-red-700/80 text-white" : "bg-amber-100/90 text-amber-950 border border-amber-200/80"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
				ref: audioRef,
				src: audioUrl,
				preload: "metadata"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: togglePlay,
				disabled: hasError,
				className: `w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 shadow-sm transition active:scale-95 ${isSender ? "bg-white text-red-700 hover:bg-amber-50" : "bg-red-600 text-white hover:bg-red-700"} ${hasError ? "opacity-50 cursor-not-allowed" : ""}`,
				title: isPlaying ? "Pause" : "Play voice message",
				children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-5 h-5 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-5 h-5 fill-current translate-x-0.5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-w-[140px] sm:min-w-[180px] space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-0.5 sm:gap-1 h-7 cursor-pointer group",
					title: "Click to seek",
					children: WAVEFORM_BARS.map((heightPercent, idx) => {
						const isPlayed = idx <= activeBarIndex;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							onClick: (e) => {
								e.stopPropagation();
								handleSeek(idx);
							},
							className: "flex-1 flex items-center justify-center h-full py-0.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: { height: `${Math.max(15, heightPercent)}%` },
								className: `w-full rounded-full transition-all duration-75 ${isPlayed ? isSender ? "bg-amber-300" : "bg-red-600" : isSender ? "bg-red-400/60 group-hover:bg-red-300/80" : "bg-amber-300/80 group-hover:bg-amber-400"}`
							})
						}, idx);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-[11px] font-mono leading-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: isSender ? "text-red-100" : "text-amber-800",
						children: isPlaying || currentTime > 0 ? formatTime(currentTime) : formatTime(duration)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [duration > 0 && (isPlaying || currentTime > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `text-[10px] ${isSender ? "text-red-200" : "text-slate-500"}`,
							children: ["/ ", formatTime(duration)]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								cycleSpeed();
							},
							className: `px-1.5 py-0.5 rounded-full text-[10px] font-bold transition active:scale-95 ${isSender ? "bg-red-800/80 text-amber-200 hover:bg-red-900" : "bg-white/80 text-red-700 hover:bg-white shadow-2xs"}`,
							title: "Change playback speed",
							children: [playbackRate, "x"]
						})]
					})]
				})]
			}),
			hasError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[10px] text-red-200 font-sans",
				title: "Audio failed to load",
				children: "⚠️"
			})
		]
	});
};
//#endregion
//#region src/components/VoiceRecorderBar.tsx
var VoiceRecorderBar = ({ onSendVoiceNote, onCancel, isUploading = false }) => {
	const [isRecording, setIsRecording] = (0, import_react.useState)(false);
	const [recordingSeconds, setRecordingSeconds] = (0, import_react.useState)(0);
	const [audioBlob, setAudioBlob] = (0, import_react.useState)(null);
	const [audioUrl, setAudioUrl] = (0, import_react.useState)(null);
	const [isPreviewPlaying, setIsPreviewPlaying] = (0, import_react.useState)(false);
	const [previewCurrentTime, setPreviewCurrentTime] = (0, import_react.useState)(0);
	const [permissionError, setPermissionError] = (0, import_react.useState)(null);
	const [audioLevels, setAudioLevels] = (0, import_react.useState)([
		15,
		25,
		40,
		20,
		30,
		60,
		45,
		25
	]);
	const mediaRecorderRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	const audioChunksRef = (0, import_react.useRef)([]);
	const timerIntervalRef = (0, import_react.useRef)(null);
	const animFrameRef = (0, import_react.useRef)(null);
	const previewAudioRef = (0, import_react.useRef)(null);
	const audioContextRef = (0, import_react.useRef)(null);
	const analyserRef = (0, import_react.useRef)(null);
	const formatTime = (secs) => {
		const m = Math.floor(secs / 60);
		const s = Math.floor(secs % 60);
		return `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
	};
	const startRecording = (0, import_react.useCallback)(async () => {
		setPermissionError(null);
		setAudioBlob(null);
		if (audioUrl) {
			URL.revokeObjectURL(audioUrl);
			setAudioUrl(null);
		}
		audioChunksRef.current = [];
		setRecordingSeconds(0);
		if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
			setPermissionError("Audio recording is not supported in this browser.");
			return;
		}
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: {
				echoCancellation: true,
				noiseSuppression: true,
				autoGainControl: true
			} });
			streamRef.current = stream;
			const mimeTypes = [
				"audio/webm;codecs=opus",
				"audio/webm",
				"audio/ogg;codecs=opus",
				"audio/mp4"
			];
			let selectedMime = "";
			for (const mime of mimeTypes) if (MediaRecorder.isTypeSupported(mime)) {
				selectedMime = mime;
				break;
			}
			const recorder = selectedMime ? new MediaRecorder(stream, { mimeType: selectedMime }) : new MediaRecorder(stream);
			mediaRecorderRef.current = recorder;
			recorder.ondataavailable = (e) => {
				if (e.data && e.data.size > 0) audioChunksRef.current.push(e.data);
			};
			recorder.onstop = () => {
				const finalType = recorder.mimeType || "audio/webm";
				const blob = new Blob(audioChunksRef.current, { type: finalType });
				setAudioBlob(blob);
				const url = URL.createObjectURL(blob);
				setAudioUrl(url);
				if (streamRef.current) {
					streamRef.current.getTracks().forEach((track) => track.stop());
					streamRef.current = null;
				}
			};
			try {
				const AudioCtx = window.AudioContext || window.webkitAudioContext;
				if (AudioCtx) {
					const audioCtx = new AudioCtx();
					audioContextRef.current = audioCtx;
					const source = audioCtx.createMediaStreamSource(stream);
					const analyser = audioCtx.createAnalyser();
					analyser.fftSize = 32;
					source.connect(analyser);
					analyserRef.current = analyser;
					const dataArray = new Uint8Array(analyser.frequencyBinCount);
					const updateLevels = () => {
						if (analyserRef.current) {
							analyserRef.current.getByteFrequencyData(dataArray);
							const sample = [];
							const step = Math.max(1, Math.floor(dataArray.length / 8));
							for (let i = 0; i < 8; i++) {
								const val = dataArray[i * step] || 0;
								sample.push(Math.max(15, Math.min(100, Math.round(val / 255 * 100))));
							}
							setAudioLevels(sample);
							animFrameRef.current = requestAnimationFrame(updateLevels);
						}
					};
					updateLevels();
				}
			} catch {}
			recorder.start(250);
			setIsRecording(true);
			timerIntervalRef.current = setInterval(() => {
				setRecordingSeconds((prev) => prev + 1);
			}, 1e3);
		} catch (err) {
			if (err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError") setPermissionError("Microphone permission was denied. Please allow microphone access to record voice messages.");
			else if (err?.name === "NotFoundError" || err?.name === "DevicesNotFoundError") setPermissionError("No microphone found. Please connect a microphone and try again.");
			else setPermissionError("Unable to access microphone. Please check browser permissions.");
		}
	}, [audioUrl]);
	const cleanupRecording = (0, import_react.useCallback)(() => {
		if (timerIntervalRef.current) {
			clearInterval(timerIntervalRef.current);
			timerIntervalRef.current = null;
		}
		if (animFrameRef.current) {
			cancelAnimationFrame(animFrameRef.current);
			animFrameRef.current = null;
		}
		if (audioContextRef.current && audioContextRef.current.state !== "closed") {
			audioContextRef.current.close().catch(() => {});
			audioContextRef.current = null;
		}
		if (streamRef.current) {
			streamRef.current.getTracks().forEach((track) => track.stop());
			streamRef.current = null;
		}
	}, []);
	const stopRecording = (0, import_react.useCallback)(() => {
		cleanupRecording();
		if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") mediaRecorderRef.current.stop();
		setIsRecording(false);
	}, [cleanupRecording]);
	const handleCancel = (0, import_react.useCallback)(() => {
		cleanupRecording();
		if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") mediaRecorderRef.current.stop();
		if (audioUrl) URL.revokeObjectURL(audioUrl);
		setAudioBlob(null);
		setAudioUrl(null);
		setIsRecording(false);
		onCancel();
	}, [
		cleanupRecording,
		audioUrl,
		onCancel
	]);
	const handleSend = async () => {
		if (!audioBlob) return;
		await onSendVoiceNote(audioBlob, recordingSeconds);
	};
	(0, import_react.useEffect)(() => {
		const audio = previewAudioRef.current;
		if (!audio) return;
		const onTimeUpdate = () => setPreviewCurrentTime(audio.currentTime);
		const onEnded = () => {
			setIsPreviewPlaying(false);
			setPreviewCurrentTime(0);
		};
		audio.addEventListener("timeupdate", onTimeUpdate);
		audio.addEventListener("ended", onEnded);
		return () => {
			audio.removeEventListener("timeupdate", onTimeUpdate);
			audio.removeEventListener("ended", onEnded);
		};
	}, [audioUrl]);
	const togglePreviewPlay = () => {
		const audio = previewAudioRef.current;
		if (!audio) return;
		if (isPreviewPlaying) {
			audio.pause();
			setIsPreviewPlaying(false);
		} else {
			audio.play().catch((err) => {
				if (err instanceof Error && (err.name === "AbortError" || err.name === "NotAllowedError")) return;
				setIsPreviewPlaying(false);
			});
			setIsPreviewPlaying(true);
		}
	};
	(0, import_react.useEffect)(() => {
		startRecording();
		return () => {
			cleanupRecording();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-gradient-to-r from-red-50 via-amber-50 to-orange-50 border-t border-red-200 p-2.5 sm:p-3 animate-in slide-in-from-bottom-2",
		children: [audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
			ref: previewAudioRef,
			src: audioUrl
		}), permissionError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 text-red-800 text-xs sm:text-sm py-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-5 h-5 text-red-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: permissionError })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: handleCancel,
				className: "px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-800 rounded-lg font-medium text-xs transition",
				children: "Dismiss"
			})]
		}) : isRecording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2 sm:gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex items-center justify-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3.5 h-3.5 rounded-full bg-red-600 animate-ping absolute" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3 h-3 rounded-full bg-red-600 relative" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-bold text-red-700 tracking-wide flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-3.5 h-3.5 animate-pulse text-red-600" }), "Recording Voice Note..."]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-sm sm:text-base font-bold text-slate-900 tabular-nums",
							children: formatTime(recordingSeconds)
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-1 h-8 px-2 bg-white/70 rounded-xl border border-red-200/60 shadow-2xs",
					children: audioLevels.map((lvl, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						style: { height: `${lvl}%` },
						className: "w-1.5 rounded-full bg-red-500 transition-all duration-100"
					}, i))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleCancel,
						className: "p-2 text-slate-500 hover:text-red-700 hover:bg-red-100/70 rounded-xl transition",
						title: "Cancel recording",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: stopRecording,
						className: "px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium text-xs sm:text-sm flex items-center gap-1.5 shadow-sm active:scale-95 transition",
						title: "Stop and preview voice message",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-3.5 h-3.5 fill-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Done" })]
					})]
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2 sm:gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: togglePreviewPlay,
					className: "w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-red-600 text-white hover:bg-red-700 flex items-center justify-center shadow-xs transition active:scale-95 shrink-0",
					title: isPreviewPlaying ? "Pause preview" : "Play preview",
					children: isPreviewPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-4 h-4 fill-white" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-white translate-x-0.5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-semibold text-amber-900 flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }),
							"Voice Note Ready (",
							formatTime(recordingSeconds),
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] text-slate-500 font-mono",
						children: [
							formatTime(previewCurrentTime),
							" / ",
							formatTime(recordingSeconds)
						]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 sm:gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: startRecording,
						disabled: isUploading,
						className: "p-2 text-slate-600 hover:text-amber-700 hover:bg-amber-100/80 rounded-xl transition",
						title: "Record again",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleCancel,
						disabled: isUploading,
						className: "p-2 text-slate-500 hover:text-red-700 hover:bg-red-100 rounded-xl transition",
						title: "Discard voice message",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleSend,
						disabled: isUploading,
						className: "px-3.5 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-xl font-medium text-xs sm:text-sm flex items-center gap-1.5 shadow-sm active:scale-95 transition",
						children: isUploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sending..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Send Voice Note" })] })
					})
				]
			})]
		})]
	});
};
//#endregion
//#region src/components/PollCharts.tsx
var PALETTE = [
	"#DC2626",
	"#D97706",
	"#059669",
	"#7C3AED",
	"#2563EB",
	"#DB2777",
	"#4B5563"
];
var PollCharts = ({ poll, compact = false }) => {
	const [chartType, setChartType] = (0, import_react.useState)("bar");
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(null);
	const totalVotes = poll.totalVotes || 0;
	const data = (0, import_react.useMemo)(() => {
		return (poll.options || []).map((opt, idx) => {
			const votes = opt.votes || 0;
			const pct = totalVotes > 0 ? Number((votes / totalVotes * 100).toFixed(1)) : 0;
			return {
				name: opt.text.length > 25 ? opt.text.slice(0, 22) + "..." : opt.text,
				fullName: opt.text,
				votes,
				percentage: pct,
				color: PALETTE[idx % PALETTE.length]
			};
		});
	}, [poll.options, totalVotes]);
	const winningOption = (0, import_react.useMemo)(() => {
		if (totalVotes === 0) return null;
		let highest = poll.options[0];
		for (const opt of poll.options) if ((opt.votes || 0) > (highest.votes || 0)) highest = opt;
		return highest;
	}, [poll.options, totalVotes]);
	if (totalVotes === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-center space-y-1.5 my-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center mx-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "w-4 h-4" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-bold text-slate-700",
				children: "No votes cast yet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-slate-500",
				children: "Cast the first vote above to generate the live real-time Recharts visualization!"
			})
		]
	});
	const CustomTooltip = ({ active, payload }) => {
		if (active && payload && payload.length) {
			const item = payload[0].payload;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-slate-900 text-white p-2.5 rounded-xl shadow-xl text-xs space-y-1 border border-slate-700 z-50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-bold text-amber-300",
					children: item.fullName
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 text-slate-300 text-[11px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Turnout:" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
						className: "text-white tabular-nums",
						children: [
							item.votes,
							" votes (",
							item.percentage,
							"%)"
						]
					})]
				})]
			});
		}
		return null;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 rounded-2xl bg-gradient-to-br from-slate-50/80 via-white to-amber-50/30 border border-slate-200 shadow-2xs space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 flex-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs font-extrabold text-slate-800 flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-4 h-4 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Democratic Pulse" })]
					}), winningOption && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-950 text-[10px] font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3 h-3 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Leading: ", winningOption.text] })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setChartType("bar"),
						className: `flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${chartType === "bar" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Bar Chart" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setChartType("pie"),
						className: `flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${chartType === "pie" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartPie, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pie Chart" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-full h-56 pt-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: "100%",
					children: chartType === "bar" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						data,
						margin: {
							top: 10,
							right: 10,
							left: -15,
							bottom: 25
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "name",
								interval: 0,
								tick: {
									fontSize: 10,
									fill: "#64748B"
								},
								angle: -15,
								textAnchor: "end"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								allowDecimals: false,
								tick: {
									fontSize: 10,
									fill: "#64748B"
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomTooltip, {}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								dataKey: "votes",
								radius: [
									6,
									6,
									0,
									0
								],
								barSize: 34,
								children: data.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
									fill: entry.color,
									className: "hover:opacity-85 transition-opacity"
								}, `cell-${index}`))
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomTooltip, {}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
							data,
							cx: "50%",
							cy: "50%",
							innerRadius: compact ? 30 : 42,
							outerRadius: compact ? 65 : 80,
							paddingAngle: 4,
							dataKey: "votes",
							onMouseEnter: (_, index) => setActiveIndex(index),
							onMouseLeave: () => setActiveIndex(null),
							children: data.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, {
								fill: entry.color,
								stroke: activeIndex === index ? "#000" : "#fff",
								strokeWidth: activeIndex === index ? 2 : 1,
								className: "transition-all cursor-pointer"
							}, `cell-${index}`))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
							verticalAlign: "bottom",
							height: 36,
							formatter: (val, entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[11px] font-semibold text-slate-700",
								children: [
									val,
									" (",
									entry.payload.percentage,
									"%)"
								]
							})
						})
					] })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-500",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1 font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Total participation: ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: totalVotes }),
						" votes"
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-amber-800 font-bold flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Live Democratic Visualization" })]
				})]
			})
		]
	});
};
//#endregion
//#region src/components/PollResultCard.tsx
var PollResultCard = ({ pollResult, onOpenPoll, isCurrentUserSender = false }) => {
	const [showChart, setShowChart] = import_react.useState(false);
	const isClosed = pollResult.status === "closed";
	const totalVotes = pollResult.totalVotes || 0;
	const pollObj = import_react.useMemo(() => ({
		id: pollResult.pollId,
		question: pollResult.question,
		status: pollResult.status,
		totalVotes: pollResult.totalVotes,
		deadline: (/* @__PURE__ */ new Date()).toISOString(),
		createdBy: "chat",
		authorName: "Mandali",
		createdAt: (/* @__PURE__ */ new Date()).toISOString(),
		options: (pollResult.options || []).map((o, idx) => ({
			id: `opt_${idx}`,
			text: o.text,
			votes: o.votes
		}))
	}), [pollResult]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-2xl p-4 border max-w-sm sm:max-w-md w-full my-1.5 shadow-xs transition ${isCurrentUserSender ? "bg-red-800 text-white border-red-700" : "bg-white text-slate-900 border-amber-200/90"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 pb-2.5 border-b border-black/10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `p-1.5 rounded-lg ${isCurrentUserSender ? "bg-white/20 text-white" : "bg-amber-100 text-amber-800"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vote, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-[10px] font-black uppercase tracking-wider ${isCurrentUserSender ? "text-amber-200" : "text-amber-800"}`,
						children: "Mandali Poll Decision"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-[10px] font-bold px-1.5 py-0.2 rounded ${isClosed ? isCurrentUserSender ? "bg-white/20 text-white" : "bg-slate-100 text-slate-700" : isCurrentUserSender ? "bg-emerald-500/30 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`,
							children: isClosed ? "Final Result" : "Live Voting"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `text-[11px] tabular-nums ${isCurrentUserSender ? "text-white/80" : "text-slate-500"}`,
							children: [
								totalVotes,
								" ",
								totalVotes === 1 ? "vote" : "votes"
							]
						})]
					})] })]
				}), isClosed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 text-[11px] font-bold text-amber-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Closed" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pt-2.5 pb-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: `text-sm font-bold leading-snug ${isCurrentUserSender ? "text-white" : "text-slate-900"}`,
					children: pollResult.question
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2 py-1",
				children: pollResult.options.map((opt, idx) => {
					const isWinning = pollResult.winningOptionText === opt.text && opt.votes > 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `flex items-center gap-1.5 truncate ${isWinning ? isCurrentUserSender ? "text-amber-300 font-bold" : "text-amber-900 font-bold" : isCurrentUserSender ? "text-white/90" : "text-slate-700"}`,
								children: [isWinning && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "w-3.5 h-3.5 text-amber-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: opt.text
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `tabular-nums shrink-0 ml-2 font-bold ${isCurrentUserSender ? "text-amber-200" : "text-amber-900"}`,
								children: [
									opt.pct,
									"%",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `text-[10px] font-normal ${isCurrentUserSender ? "text-white/70" : "text-slate-400"}`,
										children: [
											"(",
											opt.votes,
											")"
										]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `h-2 w-full rounded-full overflow-hidden ${isCurrentUserSender ? "bg-black/20" : "bg-slate-100"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `h-full rounded-full transition-all duration-500 ${isWinning ? "bg-amber-400" : isCurrentUserSender ? "bg-white/60" : "bg-amber-600"}`,
								style: { width: `${Math.max(opt.pct, 2)}%` }
							})
						})]
					}, idx);
				})
			}),
			showChart && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pt-2 pb-1 animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PollCharts, {
					poll: pollObj,
					compact: true
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-3 mt-2 border-t border-black/10 flex items-center justify-between gap-2 flex-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `text-[11px] ${isCurrentUserSender ? "text-amber-200/90" : "text-slate-500"}`,
					children: isClosed ? "Decision recorded" : "Voting in progress"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowChart(!showChart),
						className: `inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-lg transition active:scale-95 ${isCurrentUserSender ? "bg-white/20 text-white hover:bg-white/30" : "bg-purple-50 text-purple-800 hover:bg-purple-100 border border-purple-200"}`,
						title: "Toggle Recharts live bar or pie chart",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showChart ? "Hide Chart" : "Charts" })]
					}), onOpenPoll && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenPoll(pollResult.pollId),
						className: `inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg transition active:scale-95 ${isCurrentUserSender ? "bg-white text-red-800 hover:bg-amber-50 shadow-xs" : "bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isClosed ? "Details" : "Vote" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
					})]
				})]
			})
		]
	});
};
//#endregion
//#region src/components/SharePollModal.tsx
var SharePollModal = ({ polls, isOpen, onClose, onShare }) => {
	const [selectedPollId, setSelectedPollId] = (0, import_react.useState)(polls[0]?.id || "");
	const [comment, setComment] = (0, import_react.useState)("");
	const [isSharing, setIsSharing] = (0, import_react.useState)(false);
	const [shareError, setShareError] = (0, import_react.useState)(null);
	if (!isOpen) return null;
	const selectedPoll = polls.find((p) => p.id === selectedPollId) || polls[0];
	const handleShareSubmit = async (e) => {
		e.preventDefault();
		if (!selectedPoll) return;
		setIsSharing(true);
		setShareError(null);
		try {
			await onShare(selectedPoll, comment);
			onClose();
		} catch (err) {
			setShareError(err instanceof Error ? err.message : "Unable to share poll results. Please check your connection.");
		} finally {
			setIsSharing(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-red-700 via-red-800 to-amber-900 text-white p-5 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2 bg-white/10 rounded-xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vote, { className: "w-5 h-5 text-amber-300" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-white leading-tight",
						children: "Share Poll Result to Chat"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-amber-200",
						children: "Post live decision results for village group discussion"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleShareSubmit,
				className: "p-5 overflow-y-auto space-y-4",
				children: [shareError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold",
						children: "Error:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: shareError })]
				}), polls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 text-center text-slate-500 space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold",
						children: "No decision polls available"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs",
						children: "Create a decision poll in Discussions first."
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-bold text-slate-700 uppercase tracking-wide",
							children: "Select Mandali Poll"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 max-h-48 overflow-y-auto pr-1",
							children: polls.map((p) => {
								const isSelected = p.id === selectedPoll?.id;
								const isClosed = p.status === "closed";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => setSelectedPollId(p.id),
									className: `p-3 rounded-xl border text-left cursor-pointer transition flex items-start justify-between gap-3 ${isSelected ? "bg-amber-50/80 border-amber-500 shadow-2xs ring-1 ring-amber-400" : "bg-white border-slate-200 hover:border-slate-300"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${isClosed ? "bg-slate-100 text-slate-600" : "bg-emerald-100 text-emerald-800"}`,
												children: isClosed ? "Closed" : "Active"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-slate-400 tabular-nums",
												children: [p.totalVotes || 0, " votes"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-slate-900 truncate",
											children: p.question
										})]
									}), isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-4 h-4 text-amber-600 shrink-0 mt-1" })]
								}, p.id);
							})
						})]
					}),
					selectedPoll && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-bold text-slate-600 uppercase",
								children: "Preview in Chat:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold text-slate-900",
								children: selectedPoll.question
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1",
								children: selectedPoll.options.map((opt) => {
									const total = selectedPoll.totalVotes || 0;
									const count = opt.votes || 0;
									const pct = total > 0 ? Math.round(count / total * 100) : 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-600 truncate",
											children: opt.text
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-amber-900",
											children: [
												pct,
												"% (",
												count,
												")"
											]
										})]
									}, opt.id);
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-bold text-slate-700",
							children: "Add Discussion Note (Optional)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: comment,
							onChange: (e) => setComment(e.target.value),
							placeholder: "e.g. Here are the latest results for pooja timings. Please check and discuss!",
							className: "w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-red-500"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2 flex items-center justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: isSharing || !selectedPoll,
							className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition active:scale-95 disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSharing ? "Sharing..." : "Post to Community Chat" })]
						})]
					})
				] })]
			})]
		})
	});
};
//#endregion
//#region src/views/ChatView.tsx
var COMMON_EMOJIS = [
	"🙏",
	"🚩",
	"🪔",
	"🌺",
	"🕉️",
	"🐘",
	"🎉",
	"👍",
	"❤️",
	"👏",
	"💐",
	"🔔"
];
var getInitials = (name) => {
	if (!name) return "M";
	const parts = name.trim().split(/\s+/);
	if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
	return name.slice(0, 2).toUpperCase();
};
var ChatView = ({ messages, polls = [], members = [], onOpenAuth, onNavigate }) => {
	const { currentUser, isAdmin } = useAuth();
	const [inputText, setInputText] = (0, import_react.useState)("");
	const [replyingTo, setReplyingTo] = (0, import_react.useState)(null);
	const [showEmojiPicker, setShowEmojiPicker] = (0, import_react.useState)(false);
	const [isSending, setIsSending] = (0, import_react.useState)(false);
	const [clearChatCutoff, setClearChatCutoff] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem("gmm_chat_cleared_cutoff");
		} catch {
			return null;
		}
	});
	const [showClearChatModal, setShowClearChatModal] = (0, import_react.useState)(false);
	const [isClearingChat, setIsClearingChat] = (0, import_react.useState)(false);
	const visibleMessages = (0, import_react.useMemo)(() => {
		if (!clearChatCutoff) return messages;
		const cutoffTime = new Date(clearChatCutoff).getTime();
		return messages.filter((m) => new Date(m.createdAt).getTime() > cutoffTime);
	}, [messages, clearChatCutoff]);
	const handleClearChatForMe = () => {
		const now = (/* @__PURE__ */ new Date()).toISOString();
		try {
			localStorage.setItem("gmm_chat_cleared_cutoff", now);
		} catch {}
		setClearChatCutoff(now);
		setShowClearChatModal(false);
	};
	const handleRestoreChat = () => {
		try {
			localStorage.removeItem("gmm_chat_cleared_cutoff");
		} catch {}
		setClearChatCutoff(null);
	};
	const handleClearChatForEveryone = async () => {
		if (!isAdmin || !currentUser) return;
		try {
			setIsClearingChat(true);
			await clearAllChatMessagesForEveryone(currentUser.uid, currentUser.fullName);
			handleRestoreChat();
			setShowClearChatModal(false);
		} catch {
			setUploadError("Failed to clear chat for everyone. Please check permissions and connection.");
		} finally {
			setIsClearingChat(false);
		}
	};
	const [selectedMemberForDetails, setSelectedMemberForDetails] = (0, import_react.useState)(null);
	const handleMemberClick = (memberProfile, msg) => {
		if (memberProfile) setSelectedMemberForDetails(memberProfile);
		else setSelectedMemberForDetails({
			id: msg.senderId,
			userId: msg.senderId,
			fullName: msg.senderName || "Village Member",
			mobileNumber: "H. Hosahalli Mandali Contact",
			isPhonePublic: true,
			role: msg.senderRole || "member",
			joinedAt: msg.createdAt,
			villageAddress: "H. Hosahalli Village, Mandya District",
			status: "active"
		});
	};
	const [showSharePollModal, setShowSharePollModal] = (0, import_react.useState)(false);
	const handleSharePoll = async (poll, customComment) => {
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		await sharePollResultsToChat(poll, currentUser.uid, currentUser.fullName, currentUser.role, customComment);
	};
	const [isUploadingMedia, setIsUploadingMedia] = (0, import_react.useState)(false);
	const [uploadProgress, setUploadProgress] = (0, import_react.useState)(0);
	const [mediaUrl, setMediaUrl] = (0, import_react.useState)("");
	const [mediaType, setMediaType] = (0, import_react.useState)(null);
	const [mediaFileName, setMediaFileName] = (0, import_react.useState)("");
	const [mediaFileSizeFormatted, setMediaFileSizeFormatted] = (0, import_react.useState)("");
	const [mediaPreviewUrl, setMediaPreviewUrl] = (0, import_react.useState)("");
	const [uploadError, setUploadError] = (0, import_react.useState)(null);
	const [messageToDelete, setMessageToDelete] = (0, import_react.useState)(null);
	const [isRecordingVoice, setIsRecordingVoice] = (0, import_react.useState)(false);
	const [showMediaUrlInput, setShowMediaUrlInput] = (0, import_react.useState)(false);
	const [directUrlValue, setDirectUrlValue] = (0, import_react.useState)("");
	const [selectedMedia, setSelectedMedia] = (0, import_react.useState)(null);
	const allChatMedia = (0, import_react.useMemo)(() => {
		return visibleMessages.filter((m) => !m.isDeleted && !!m.mediaUrl && (m.mediaType === "image" || m.mediaType === "video")).map((m) => ({
			id: m.id,
			url: m.mediaUrl,
			type: m.mediaType === "video" ? "video" : "image",
			fileName: m.fileName,
			senderName: m.senderName,
			createdAt: m.createdAt,
			caption: m.text
		}));
	}, [visibleMessages]);
	const fileInputRef = (0, import_react.useRef)(null);
	const messagesEndRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [visibleMessages.length]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (mediaPreviewUrl && mediaPreviewUrl.startsWith("blob:")) URL.revokeObjectURL(mediaPreviewUrl);
		};
	}, [mediaPreviewUrl]);
	/**
	* Handles local file selection with strict validation for JPEG, PNG, MP4 and size limits
	*/
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setUploadError(null);
		const validation = validateMediaFile(file);
		if (!validation.isValid || !validation.mediaType) {
			setUploadError(validation.error || "Please select a valid image (JPEG, PNG) or video (MP4) within permitted size limits.");
			if (fileInputRef.current) fileInputRef.current.value = "";
			return;
		}
		if (!currentUser) {
			onOpenAuth();
			if (fileInputRef.current) fileInputRef.current.value = "";
			return;
		}
		const localPreview = URL.createObjectURL(file);
		setMediaPreviewUrl(localPreview);
		setMediaType(validation.mediaType);
		setMediaFileName(file.name);
		setMediaFileSizeFormatted(formatFileSize(file.size));
		setIsUploadingMedia(true);
		setUploadProgress(10);
		try {
			const result = await uploadChatMedia(file, currentUser.uid, (progress) => {
				setUploadProgress(progress);
			});
			setMediaUrl(result.downloadUrl);
			setMediaType(result.mediaType);
			setMediaFileName(result.fileName);
			setIsUploadingMedia(false);
			setUploadProgress(100);
		} catch (err) {
			setUploadError(err instanceof Error ? err.message : "Media upload failed. Please try again.");
			cancelMediaAttachment();
		} finally {
			if (fileInputRef.current) fileInputRef.current.value = "";
		}
	};
	/**
	* Applies direct web image/video URL if user chooses manual link entry
	*/
	const handleApplyDirectUrl = (e) => {
		e.preventDefault();
		if (!directUrlValue.trim()) return;
		const val = directUrlValue.trim();
		const lower = val.toLowerCase();
		const isVid = lower.includes(".mp4") || lower.includes(".webm") || lower.includes(".mov");
		setMediaUrl(val);
		setMediaPreviewUrl(val);
		setMediaType(isVid ? "video" : "image");
		setMediaFileName(val.split("/").pop()?.split("?")[0] || (isVid ? "Video attachment" : "Photo attachment"));
		setMediaFileSizeFormatted("Web Link");
		setShowMediaUrlInput(false);
		setDirectUrlValue("");
		setUploadError(null);
	};
	/**
	* Cancels the active media attachment
	*/
	const cancelMediaAttachment = () => {
		if (mediaPreviewUrl && mediaPreviewUrl.startsWith("blob:")) URL.revokeObjectURL(mediaPreviewUrl);
		setMediaUrl("");
		setMediaPreviewUrl("");
		setMediaType(null);
		setMediaFileName("");
		setMediaFileSizeFormatted("");
		setIsUploadingMedia(false);
		setUploadProgress(0);
	};
	/**
	* Sends the chat message with text, media URL, reply context, and member credentials
	*/
	const handleSend = async (e) => {
		e.preventDefault();
		if (isUploadingMedia) return;
		if (!inputText.trim() && !mediaUrl) return;
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		setIsSending(true);
		try {
			const newMsg = {
				senderId: currentUser.uid,
				senderName: currentUser.fullName,
				senderRole: currentUser.role,
				text: inputText.trim()
			};
			if (mediaUrl) newMsg.mediaUrl = mediaUrl;
			if (mediaType) newMsg.mediaType = mediaType;
			if (mediaFileName) newMsg.fileName = mediaFileName;
			if (replyingTo) {
				newMsg.replyToId = replyingTo.id;
				if (replyingTo.text) newMsg.replyToText = replyingTo.text;
				if (replyingTo.senderName) newMsg.replyToSender = replyingTo.senderName;
			}
			await sendChatMessage(newMsg);
			setInputText("");
			cancelMediaAttachment();
			setReplyingTo(null);
			setShowEmojiPicker(false);
			setShowMediaUrlInput(false);
			setUploadError(null);
		} catch {
			setUploadError("Failed to send message. Please check connection and try again.");
		} finally {
			setIsSending(false);
		}
	};
	/**
	* Records and sends a voice note using MediaRecorder and Firebase Storage
	*/
	const handleSendVoiceNote = async (audioBlob, durationSeconds) => {
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		setIsUploadingMedia(true);
		setUploadProgress(15);
		try {
			const uploadRes = await uploadAudioBlob(audioBlob, currentUser.uid, durationSeconds, (progress) => setUploadProgress(progress));
			const voiceMsg = {
				senderId: currentUser.uid,
				senderName: currentUser.fullName,
				senderRole: currentUser.role,
				text: "",
				mediaUrl: uploadRes.downloadUrl,
				mediaType: "audio",
				audioDuration: durationSeconds,
				fileName: uploadRes.fileName
			};
			if (replyingTo) {
				voiceMsg.replyToId = replyingTo.id;
				const repText = replyingTo.text || (replyingTo.mediaType === "audio" ? "🎤 Voice message" : void 0);
				if (repText) voiceMsg.replyToText = repText;
				if (replyingTo.senderName) voiceMsg.replyToSender = replyingTo.senderName;
			}
			await sendChatMessage(voiceMsg);
			setIsRecordingVoice(false);
			setReplyingTo(null);
			setUploadError(null);
		} catch (err) {
			setUploadError(err instanceof Error ? err.message : "Failed to send voice note. Please try again.");
		} finally {
			setIsUploadingMedia(false);
			setUploadProgress(0);
		}
	};
	const handleDelete = (msg) => {
		setMessageToDelete(msg);
	};
	const confirmDeleteMessage = async () => {
		if (!messageToDelete) return;
		try {
			await deleteChatMessage(messageToDelete.id, currentUser?.uid, currentUser?.fullName);
		} catch {
			setUploadError("Failed to delete message. Please check connection.");
		} finally {
			setMessageToDelete(null);
		}
	};
	const addEmoji = (emoji) => {
		setInputText((prev) => prev + emoji);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-120px)] max-h-[840px] bg-slate-50/70 rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "file",
				ref: fileInputRef,
				onChange: handleFileChange,
				accept: "image/*,video/*",
				className: "hidden"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between shadow-2xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-9 h-9 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-sm ring-1 ring-red-200 shadow-2xs",
						children: "🕉️"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-bold text-slate-900 leading-tight",
						children: "GMM Village Group Chat"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-[11px] text-slate-500",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 text-emerald-600 font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" }), "Live Feed (Photos & Videos Enabled)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "H. Hosahalli Mandali" })
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						clearChatCutoff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleRestoreChat,
							className: "text-[11px] font-semibold text-amber-800 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2 py-1 rounded-lg transition flex items-center gap-1 shadow-2xs active:scale-95 cursor-pointer",
							title: "Restore cleared messages",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Restore"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowClearChatModal(true),
							className: "text-[11px] font-semibold text-slate-700 hover:text-red-700 hover:bg-red-50 border border-slate-300 px-2.5 py-1 rounded-lg transition flex items-center gap-1 shadow-2xs cursor-pointer active:scale-95",
							title: "Clear Chat messages",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5 text-red-600" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden xs:inline",
									children: "Clear Chat"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "xs:hidden",
									children: "Clear"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full hidden sm:inline-block",
							children: [visibleMessages.length, " messages"]
						})
					]
				})]
			}),
			uploadError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-red-50 border-b border-red-200 px-4 py-2.5 flex items-center justify-between text-xs text-red-800 animate-in fade-in",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-red-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadError })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setUploadError(null),
					className: "p-1 hover:bg-red-100 rounded text-red-600",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 overflow-y-auto p-4 space-y-3.5 chat-scroll bg-gradient-to-b from-[#FAF8F5] to-[#F5F2EC]",
				children: [visibleMessages.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: MessageSquare,
					title: clearChatCutoff ? "Chat history cleared." : "No messages yet.",
					description: clearChatCutoff ? "You cleared the chat on this screen. Tap 'Restore' above if you want to view previous messages again." : "The mandali conversation is initially empty. Send a message, photo, or festival video to communicate with fellow village members!",
					className: "my-auto bg-transparent border-0"
				}) : visibleMessages.map((msg) => {
					const isMe = currentUser?.uid === msg.senderId;
					if (msg.isAnnouncement || msg.senderId === "system") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-center my-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-3.5 py-1.5 rounded-full bg-amber-100/90 text-amber-950 text-xs font-medium border border-amber-300/80 shadow-2xs text-center max-w-sm",
							children: msg.text
						})
					}, msg.id);
					const senderMember = members?.find((m) => m.id === msg.senderId || m.userId === msg.senderId);
					const displayName = msg.senderName || senderMember?.fullName || (isMe ? "You" : "Member");
					const avatarUrl = senderMember?.avatarUrl;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `flex gap-2 group mb-2.5 items-end ${isMe ? "flex-row-reverse self-end" : "flex-row self-start"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleMemberClick(senderMember, msg),
							className: `w-7 h-7 sm:w-8 sm:h-8 rounded-full shrink-0 flex items-center justify-center text-[10px] sm:text-xs font-bold shadow-2xs overflow-hidden cursor-pointer hover:scale-105 active:scale-95 transition-transform ${isMe ? "bg-red-800 text-amber-200 ring-2 ring-red-300" : "bg-amber-100 text-amber-900 ring-2 ring-amber-300"}`,
							title: `Click to view ${displayName}'s profile and contact`,
							children: avatarUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: avatarUrl,
								alt: displayName,
								className: "w-full h-full object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getInitials(displayName) })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `relative max-w-[82%] sm:max-w-md rounded-2xl p-3 shadow-xs transition-all ${isMe ? "bg-red-700 text-white rounded-br-none" : "bg-white text-slate-900 rounded-bl-none border border-slate-200/90"} ${msg.isDeleted ? "italic text-opacity-70" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center justify-between gap-2 mb-1.5 pb-1 border-b border-black/5 dark:border-white/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleMemberClick(senderMember, msg),
											className: `text-xs font-extrabold truncate text-left cursor-pointer hover:underline flex items-center gap-1 group/name ${isMe ? "text-amber-200 hover:text-white" : "text-red-700 hover:text-red-900 font-bold"}`,
											title: `Click to view ${displayName}'s details & mobile number`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: isMe ? `${displayName} (You)` : displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-2.5 h-2.5 opacity-60 group-hover/name:opacity-100 transition-opacity shrink-0" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[9px] font-bold px-1.5 py-0.2 rounded-full shrink-0 ${isMe ? "bg-red-800/80 text-amber-200 border border-amber-300/30" : msg.senderRole === "admin" ? "bg-red-100 text-red-800 border border-red-200 font-extrabold" : "bg-amber-100 text-amber-900 border border-amber-200"}`,
											children: msg.senderRole === "admin" ? "Admin" : senderMember?.villageAddress ? "H. Hosahalli" : "Member"
										})]
									})
								}),
								msg.replyToText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `mb-2 p-2 rounded-lg text-[11px] border-l-2 ${isMe ? "bg-red-800/60 border-amber-300 text-red-100" : "bg-slate-100 border-red-500 text-slate-600"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "block text-[10px] text-amber-300 uppercase tracking-wider",
										children: ["Replying to ", msg.replyToSender]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate block",
										children: msg.replyToText
									})]
								}),
								msg.mediaUrl && msg.mediaType === "image" && !msg.isDeleted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => setSelectedMedia({
										id: msg.id,
										url: msg.mediaUrl,
										type: "image",
										fileName: msg.fileName,
										senderName: msg.senderName,
										createdAt: msg.createdAt,
										caption: msg.text
									}),
									className: "relative mb-2 rounded-xl overflow-hidden group/thumb cursor-pointer bg-black/10 hover:ring-2 hover:ring-amber-400/90 transition shadow-xs max-w-sm",
									title: "Tap thumbnail to open in MediaViewer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: msg.mediaUrl,
											alt: msg.fileName || "Photo attachment",
											referrerPolicy: "no-referrer",
											className: "max-h-60 sm:max-h-72 w-full object-cover rounded-xl transition duration-300 group-hover/thumb:scale-[1.02]"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute inset-0 bg-black/30 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center pointer-events-none",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-3 rounded-full bg-black/70 text-white shadow-xl backdrop-blur-xs flex items-center gap-1.5 transform group-hover/thumb:scale-105 transition-transform",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-5 h-5 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs font-semibold pr-1",
													children: "Expand"
												})]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/60 text-white backdrop-blur-xs shadow-xs group-hover/thumb:opacity-0 transition-opacity",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5 text-white" })
										})
									]
								}),
								msg.mediaUrl && msg.mediaType === "video" && !msg.isDeleted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => setSelectedMedia({
										id: msg.id,
										url: msg.mediaUrl,
										type: "video",
										fileName: msg.fileName,
										senderName: msg.senderName,
										createdAt: msg.createdAt,
										caption: msg.text
									}),
									className: "relative mb-2 rounded-xl overflow-hidden group/video cursor-pointer bg-black/40 hover:ring-2 hover:ring-red-500/90 transition shadow-xs max-w-sm",
									title: "Tap thumbnail to play in MediaViewer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
											src: msg.mediaUrl,
											preload: "metadata",
											playsInline: true,
											muted: true,
											className: "max-h-60 sm:max-h-72 w-full object-cover rounded-xl bg-black"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute inset-0 bg-black/35 group-hover/video:bg-black/20 transition-colors flex items-center justify-center pointer-events-none",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-red-600/95 text-white flex items-center justify-center shadow-xl border-2 border-white/50 group-hover/video:scale-110 group-hover/video:bg-red-600 transition-all",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-6 h-6 sm:w-7 sm:h-7 fill-white text-white translate-x-0.5" })
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/75 text-white text-[10px] font-semibold flex items-center gap-1 backdrop-blur-xs pointer-events-none",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-3 h-3 text-red-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Video" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 text-white backdrop-blur-xs shadow-xs opacity-0 group-hover/video:opacity-100 transition-opacity pointer-events-none",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5" })
										})
									]
								}),
								msg.mediaUrl && msg.mediaType === "audio" && !msg.isDeleted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2 w-full min-w-[200px] sm:min-w-[260px] max-w-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioMessagePlayer, {
										audioUrl: msg.mediaUrl,
										duration: msg.audioDuration,
										fileName: msg.fileName,
										isSender: isMe
									})
								}),
								msg.pollResult && !msg.isDeleted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PollResultCard, {
										pollResult: msg.pollResult,
										isCurrentUserSender: isMe,
										onOpenPoll: () => onNavigate && onNavigate("discussions")
									})
								}),
								msg.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs sm:text-sm whitespace-pre-wrap break-words leading-relaxed",
									children: msg.text
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `flex items-center justify-end gap-1 mt-1 text-[10px] tabular-nums ${isMe ? "text-red-200" : "text-slate-400"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(msg.createdAt).toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit"
									}) }), isMe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "w-3.5 h-3.5 text-amber-300" })]
								}),
								!msg.isDeleted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `absolute top-1 ${isMe ? "-left-16" : "-right-16"} hidden group-hover:flex items-center gap-1 bg-white/95 rounded-lg border border-slate-200 shadow-sm p-1 z-10`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setReplyingTo(msg),
										className: "p-1 rounded text-slate-500 hover:text-red-600 hover:bg-slate-100",
										title: "Reply",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reply, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => handleDelete(msg),
										className: "p-1 rounded text-slate-500 hover:text-red-600 hover:bg-slate-100",
										title: "Delete message",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})
							]
						})]
					}, msg.id);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })]
			}),
			showEmojiPicker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-white border-t border-slate-200 px-4 py-2 flex items-center gap-2 overflow-x-auto",
				children: COMMON_EMOJIS.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => addEmoji(e),
					className: "text-lg hover:scale-125 transition-transform p-1",
					children: e
				}, e))
			}),
			showMediaUrlInput && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleApplyDirectUrl,
				className: "bg-slate-50 px-4 py-2.5 border-t border-slate-200 flex items-center gap-2 animate-in fade-in",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "url",
						value: directUrlValue,
						onChange: (e) => setDirectUrlValue(e.target.value),
						placeholder: "Paste direct Image URL or Video URL...",
						className: "flex-1 text-xs p-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 bg-white"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "px-3 py-1.5 text-xs bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium shadow-2xs",
						children: "Attach"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowMediaUrlInput(false),
						className: "p-1.5 text-slate-400 hover:text-slate-600 rounded-lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})
				]
			}),
			(mediaPreviewUrl || isUploadingMedia) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-amber-50/95 px-4 py-2.5 border-t border-amber-200 flex items-center justify-between text-xs animate-in slide-in-from-bottom-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [mediaType === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => setSelectedMedia({
							url: mediaPreviewUrl,
							type: "image",
							fileName: mediaFileName,
							senderName: currentUser?.fullName || "Me",
							caption: inputText
						}),
						className: "relative w-12 h-12 rounded-lg overflow-hidden border border-amber-300 bg-black/10 shrink-0 cursor-pointer hover:opacity-85 transition group/stage",
						title: "Tap to preview in MediaViewer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: mediaPreviewUrl,
							alt: "Preview",
							className: "w-full h-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 group-hover/stage:opacity-100 transition",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-4 h-4 text-white" })
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						onClick: () => setSelectedMedia({
							url: mediaPreviewUrl,
							type: "video",
							fileName: mediaFileName,
							senderName: currentUser?.fullName || "Me",
							caption: inputText
						}),
						className: "w-12 h-12 rounded-lg bg-black flex items-center justify-center text-white shrink-0 shadow-2xs cursor-pointer hover:bg-slate-800 transition",
						title: "Tap to preview video in MediaViewer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-6 h-6 rounded-full bg-red-600 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3 fill-white text-white translate-x-0.2" })
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-amber-950 space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "font-bold flex items-center gap-1.5",
							children: [
								mediaType === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-3.5 h-3.5 text-red-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-3.5 h-3.5 text-red-600" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mediaType === "image" ? "Photo Attached" : "Video Attached" }),
								isUploadingMedia && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-amber-700 font-normal flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3 h-3 animate-spin text-amber-600" }),
										"Uploading ",
										uploadProgress,
										"%..."
									]
								}),
								!isUploadingMedia && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-emerald-700 font-medium bg-emerald-100 px-1.5 py-0.2 rounded flex items-center gap-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, { className: "w-3 h-3" }), " Ready"]
								})
							]
						}), isUploadingMedia ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-44 sm:w-56 bg-amber-200/80 rounded-full h-1.5 overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-red-600 h-full transition-all duration-200",
								style: { width: `${uploadProgress}%` }
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-slate-600 truncate max-w-xs sm:max-w-md",
							children: [
								mediaFileName,
								" ",
								mediaFileSizeFormatted && `(${mediaFileSizeFormatted})`
							]
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: cancelMediaAttachment,
					className: "p-1.5 text-slate-400 hover:text-red-700 hover:bg-red-100 rounded-lg transition",
					title: "Remove attachment",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}),
			replyingTo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-amber-50 px-4 py-2 border-t border-amber-200 flex items-center justify-between text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 truncate",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reply, { className: "w-4 h-4 text-amber-700 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "truncate text-slate-700",
						children: [
							"Replying to ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: replyingTo.senderName }),
							":",
							" ",
							replyingTo.text ? `"${replyingTo.text}"` : replyingTo.mediaType === "audio" ? "🎤 Voice message" : replyingTo.mediaType === "image" ? "📷 Photo" : "🎥 Video"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setReplyingTo(null),
					className: "p-1 text-slate-400 hover:text-slate-600",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
				})]
			}),
			currentUser ? isRecordingVoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceRecorderBar, {
				onSendVoiceNote: handleSendVoiceNote,
				onCancel: () => setIsRecordingVoice(false),
				isUploading: isUploadingMedia
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSend,
				className: "p-2.5 sm:p-3 bg-white border-t border-slate-200 flex items-center gap-1.5 sm:gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => fileInputRef.current?.click(),
						disabled: isUploadingMedia,
						className: "p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 transition active:scale-95 disabled:opacity-40",
						title: `Attach Photo (JPEG, PNG up to ${MAX_IMAGE_SIZE_BYTES / 1048576}MB) or Video (MP4 up to ${MAX_VIDEO_SIZE_BYTES / 1048576}MB)`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setIsRecordingVoice(true),
						disabled: isUploadingMedia || isSending,
						className: "p-2 rounded-xl text-red-600 hover:text-red-700 hover:bg-red-50 transition active:scale-95 disabled:opacity-40",
						title: "Record voice note (MediaRecorder)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowMediaUrlInput(!showMediaUrlInput),
						disabled: isUploadingMedia,
						className: "p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 transition active:scale-95 disabled:opacity-40",
						title: "Attach direct Web Media URL",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "w-5 h-5" })
					}),
					polls && polls.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowSharePollModal(true),
						disabled: isUploadingMedia || isSending,
						className: "p-2 rounded-xl text-amber-700 hover:text-amber-800 hover:bg-amber-50 transition active:scale-95 disabled:opacity-40",
						title: "Share Poll Decision Results to Chat",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vote, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowEmojiPicker(!showEmojiPicker),
						className: "p-2 rounded-xl text-slate-500 hover:text-amber-600 hover:bg-slate-100 transition hidden sm:inline-flex",
						title: "Emojis",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: inputText,
						onChange: (e) => setInputText(e.target.value),
						placeholder: mediaPreviewUrl ? "Add a caption for this photo/video (optional)..." : "Type a message or tap 🎤 to record voice note...",
						enterKeyHint: "send",
						autoComplete: "off",
						className: "flex-1 text-xs sm:text-sm p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-slate-900 placeholder:text-slate-400 font-medium"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: isSending || isUploadingMedia || !inputText.trim() && !mediaUrl,
						className: "p-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white disabled:opacity-40 transition active:scale-95 shadow-xs flex items-center justify-center shrink-0 min-w-10",
						title: "Send",
						children: isSending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" })
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3.5 bg-amber-50/80 border-t border-amber-200 flex items-center justify-between text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-amber-900 font-medium",
					children: "Sign in with your mobile number to send messages, photos, videos, and voice notes."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onOpenAuth,
					className: "px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs",
					children: "Sign In"
				})]
			}),
			selectedMedia && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaViewer, {
				media: selectedMedia,
				allMedia: allChatMedia,
				onClose: () => setSelectedMedia(null),
				onSelectMedia: (media) => setSelectedMedia(media)
			}),
			polls && polls.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SharePollModal, {
				polls,
				isOpen: showSharePollModal,
				onClose: () => setShowSharePollModal(false),
				onShare: handleSharePoll
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmModal, {
				isOpen: !!messageToDelete,
				title: "Delete Message",
				message: "Are you sure you want to delete this message for everyone in the mandali chat?",
				confirmLabel: "Delete Message",
				cancelLabel: "Keep Message",
				isDestructive: true,
				onConfirm: confirmDeleteMessage,
				onCancel: () => setMessageToDelete(null)
			}),
			selectedMemberForDetails && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberDetailModal, {
				member: selectedMemberForDetails,
				isOpen: !!selectedMemberForDetails,
				onClose: () => setSelectedMemberForDetails(null),
				onNavigate
			}),
			showClearChatModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-slate-200 animate-in zoom-in-95 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-slate-900",
								children: "Clear Chat History"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Choose how you want to clear messages"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600 leading-relaxed",
							children: "Clearing chat will clear all existing conversation messages from your chat screen."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleClearChatForMe,
									className: "w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer active:scale-95",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clear on This Device (For Me)" })
								}),
								isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isClearingChat,
									onClick: handleClearChatForEveryone,
									className: "w-full py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-xs disabled:opacity-50 cursor-pointer active:scale-95",
									children: isClearingChat ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Clearing for Everyone..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Delete All Messages for Everyone (Admin)" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowClearChatModal(false),
									className: "w-full py-2 px-3 rounded-xl text-slate-500 hover:text-slate-700 font-semibold text-xs transition cursor-pointer",
									children: "Cancel"
								})
							]
						})
					]
				})
			})
		]
	});
};
//#endregion
//#region src/views/DiscussionsView.tsx
var DISCUSSION_CATEGORIES = [
	"Ganesh Chaturthi Arrangements",
	"Decorations",
	"Pooja & Rituals",
	"Cultural Programs",
	"Food & Prasada",
	"Volunteers",
	"Cleaning & Seva",
	"Finance & Donations",
	"General Discussion"
];
var DiscussionsView = ({ discussions = [], polls = [], onOpenAuth, onNavigate }) => {
	const { currentUser, isLoggedIn, isAdmin } = useAuth();
	const [activeTab, setActiveTab] = (0, import_react.useState)("polls");
	const [showCreatePoll, setShowCreatePoll] = (0, import_react.useState)(false);
	const [pollQuestion, setPollQuestion] = (0, import_react.useState)("");
	const [pollDesc, setPollDesc] = (0, import_react.useState)("");
	const [pollOptions, setPollOptions] = (0, import_react.useState)(["", ""]);
	const [pollDeadline, setPollDeadline] = (0, import_react.useState)("");
	const [pollVotingLoading, setPollVotingLoading] = (0, import_react.useState)(null);
	const [sharingPollId, setSharingPollId] = (0, import_react.useState)(null);
	const [pollReminderSendingId, setPollReminderSendingId] = (0, import_react.useState)(null);
	const [pollReminderFeedback, setPollReminderFeedback] = (0, import_react.useState)(null);
	const [expandedChartPollIds, setExpandedChartPollIds] = (0, import_react.useState)({});
	const [pollViewMode, setPollViewMode] = (0, import_react.useState)("standard");
	const togglePollChart = (pollId) => {
		setExpandedChartPollIds((prev) => ({
			...prev,
			[pollId]: !prev[pollId]
		}));
	};
	const [pollToCloseId, setPollToCloseId] = (0, import_react.useState)(null);
	const [pollSubmitError, setPollSubmitError] = (0, import_react.useState)(null);
	const [discSubmitError, setDiscSubmitError] = (0, import_react.useState)(null);
	const [replyError, setReplyError] = (0, import_react.useState)(null);
	const handleSharePollToChat = async (poll) => {
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		setSharingPollId(poll.id);
		try {
			await sharePollResultsToChat(poll, currentUser.uid, currentUser.fullName, currentUser.role);
			if (onNavigate) onNavigate("chat");
		} catch (err) {
			setPollReminderFeedback("Could not share poll: " + (err?.message || "Check network connection"));
			setTimeout(() => setPollReminderFeedback(null), 4e3);
		} finally {
			setSharingPollId(null);
		}
	};
	const handleSendPollReminder = async (poll) => {
		setPollReminderSendingId(poll.id);
		try {
			await sendManualReminder({
				id: poll.id,
				type: "poll",
				title: poll.question,
				deadlineOrDate: poll.deadline
			});
			setPollReminderFeedback(`24h reminder notification dispatched for "${poll.question}"!`);
			setTimeout(() => setPollReminderFeedback(null), 4e3);
		} catch (err) {
			setPollReminderFeedback("Failed to send reminder: " + (err?.message || "Unexpected issue"));
			setTimeout(() => setPollReminderFeedback(null), 4e3);
		} finally {
			setPollReminderSendingId(null);
		}
	};
	const [showCreateDiscussion, setShowCreateDiscussion] = (0, import_react.useState)(false);
	const [discTitle, setDiscTitle] = (0, import_react.useState)("");
	const [discCategory, setDiscCategory] = (0, import_react.useState)(DISCUSSION_CATEGORIES[0]);
	const [discContent, setDiscContent] = (0, import_react.useState)("");
	const [discMediaUrl, setDiscMediaUrl] = (0, import_react.useState)("");
	const [expandedDiscussionId, setExpandedDiscussionId] = (0, import_react.useState)(null);
	const [replyText, setReplyText] = (0, import_react.useState)("");
	const handleVote = async (pollId, optionId) => {
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		setPollVotingLoading(optionId);
		try {
			await voteInPoll(pollId, optionId, currentUser.uid);
		} catch (err) {
			setPollReminderFeedback("Could not register vote: " + (err?.message || "Check connection"));
			setTimeout(() => setPollReminderFeedback(null), 4e3);
		} finally {
			setPollVotingLoading(null);
		}
	};
	const handleConfirmClosePoll = async () => {
		if (!isAdmin || !pollToCloseId) return;
		try {
			await closePoll(pollToCloseId, currentUser?.uid || "admin", currentUser?.fullName || "Admin");
			setPollReminderFeedback("Poll finalized and voting closed.");
			setTimeout(() => setPollReminderFeedback(null), 3e3);
		} catch (err) {
			setPollReminderFeedback("Failed to close poll: " + (err?.message || "Error occurred"));
			setTimeout(() => setPollReminderFeedback(null), 4e3);
		} finally {
			setPollToCloseId(null);
		}
	};
	const handleCreatePollSubmit = async (e) => {
		e.preventDefault();
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		const cleanOptions = pollOptions.filter((o) => o.trim().length > 0).map((text, idx) => ({
			id: `opt_${Date.now()}_${idx}`,
			text: text.trim(),
			votes: 0
		}));
		if (cleanOptions.length < 2) {
			setPollSubmitError("Please provide at least 2 distinct options for the poll.");
			return;
		}
		try {
			setPollSubmitError(null);
			await createPoll({
				question: pollQuestion.trim(),
				description: pollDesc.trim() || void 0,
				createdBy: currentUser.uid,
				authorName: currentUser.fullName,
				status: "active",
				deadline: pollDeadline || new Date(Date.now() + 6048e5).toISOString(),
				options: cleanOptions
			}, currentUser.uid, currentUser.fullName);
			setShowCreatePoll(false);
			setPollQuestion("");
			setPollDesc("");
			setPollOptions(["", ""]);
		} catch (err) {
			setPollSubmitError(err?.message || "Failed to publish decision poll. Please try again.");
		}
	};
	const handleCreateDiscussionSubmit = async (e) => {
		e.preventDefault();
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		try {
			setDiscSubmitError(null);
			let mType = void 0;
			if (discMediaUrl.trim()) {
				const u = discMediaUrl.toLowerCase();
				mType = u.match(/\.(mp4|webm|mov)$/) || u.includes("youtube") ? "video" : "image";
			}
			await createDiscussion({
				title: discTitle.trim(),
				category: discCategory,
				description: discContent.trim(),
				mediaUrl: discMediaUrl.trim() || void 0,
				mediaType: mType,
				authorId: currentUser.uid,
				authorName: currentUser.fullName,
				isPinned: false,
				isClosed: false
			});
			setShowCreateDiscussion(false);
			setDiscTitle("");
			setDiscContent("");
			setDiscMediaUrl("");
		} catch (err) {
			setDiscSubmitError(err?.message || "Failed to create discussion topic. Please try again.");
		}
	};
	const handleAddReply = async (discussionId) => {
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		if (!replyText.trim()) return;
		try {
			setReplyError(null);
			await addDiscussionReply(discussionId, currentUser.uid, currentUser.fullName, replyText.trim());
			setReplyText("");
		} catch (err) {
			setReplyError(err?.message || "Unable to post reply. Please try again.");
			setTimeout(() => setReplyError(null), 4e3);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 pb-12 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight",
					children: "Decisions & Mandali Discussions"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: "Democratic village voting, topic coordination, and committee planning"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start sm:self-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("polls"),
						className: `flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${activeTab === "polls" ? "bg-white text-red-700 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vote, { className: "w-4 h-4 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Group Decisions (",
							polls.length,
							")"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("discussions"),
						className: `flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${activeTab === "discussions" ? "bg-white text-red-700 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Topic Discussions (",
							discussions.length,
							")"
						] })]
					})]
				})]
			}),
			activeTab === "polls" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm sm:text-base font-extrabold text-slate-900 tracking-tight",
								children: "Democratic Mandali Decisions"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold",
								children: [
									polls.length,
									" Poll",
									polls.length === 1 ? "" : "s"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 mt-0.5",
							children: "Real-time voting & interactive Recharts bar and pie data visualization"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 flex-wrap",
							children: [polls.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 bg-slate-100 p-0.5 rounded-xl border border-slate-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setPollViewMode("standard"),
									className: `flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${pollViewMode === "standard" ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ballot View" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPollViewMode("charts"),
									className: `flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition ${pollViewMode === "charts" ? "bg-white text-red-700 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "w-3.5 h-3.5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Visual Charts" })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									if (!isLoggedIn) onOpenAuth();
									else setShowCreatePoll(true);
								},
								className: "flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition active:scale-95",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create New Poll" })]
							})]
						})]
					}),
					pollReminderFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 bg-emerald-50 border border-emerald-300 rounded-2xl text-xs font-bold text-emerald-900 flex items-center gap-2 animate-in fade-in",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pollReminderFeedback })]
					}),
					polls.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						icon: Vote,
						title: "No polls or decisions yet.",
						description: "The decision system is initially empty. Mandali administrators and coordinators can create a poll for meeting dates, pooja times, or decoration themes.",
						actionText: "Create First Decision Poll",
						onAction: () => {
							if (!isLoggedIn) onOpenAuth();
							else setShowCreatePoll(true);
						},
						className: "my-6"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-4",
						children: polls.map((poll) => {
							const isClosed = poll.status === "closed";
							const total = poll.totalVotes || 0;
							const now = Date.now();
							const diffMs = (poll.deadline ? new Date(poll.deadline).getTime() : 0) - now;
							const diffHours = diffMs / 36e5;
							const isClosingSoon = !isClosed && diffMs > 0 && diffHours <= 24;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `p-5 bg-white rounded-2xl border transition-all space-y-3 ${isClosingSoon ? "border-amber-400 bg-gradient-to-r from-amber-50/40 via-white to-orange-50/30 shadow-xs ring-1 ring-amber-300/50" : "border-slate-200/90 shadow-2xs"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 flex-wrap",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: `text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${isClosed ? "bg-slate-100 text-slate-600" : "bg-emerald-100 text-emerald-800"}`,
															children: isClosed ? "Closed" : "Active Voting"
														}),
														isClosingSoon && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-500 text-white flex items-center gap-1 animate-pulse",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }),
																"Closes in ",
																Math.max(1, Math.round(diffHours)),
																"h · 24h Reminder Active"
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs text-slate-400",
															children: "·"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-xs text-slate-500",
															children: ["Created by ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: poll.authorName })]
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-base font-bold text-slate-900",
													children: poll.question
												}),
												poll.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-slate-600 leading-relaxed",
													children: poll.description
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => togglePollChart(poll.id),
												className: `px-2 py-0.5 rounded-lg border text-[10px] font-bold flex items-center gap-1 transition ${expandedChartPollIds[poll.id] || pollViewMode === "charts" ? "border-purple-300 bg-purple-100 text-purple-900" : "border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-800"}`,
												title: "Toggle interactive Recharts visualization",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "w-3 h-3 text-purple-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: expandedChartPollIds[poll.id] || pollViewMode === "charts" ? "Hide Chart" : "Chart View" })]
											}), isAdmin && !isClosed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setPollToCloseId(poll.id),
												className: "px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:text-red-700 hover:bg-red-50 border border-slate-200 rounded-lg shrink-0",
												children: "Close Poll"
											})]
										})]
									}),
									(pollViewMode === "charts" || expandedChartPollIds[poll.id]) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "pt-1 pb-2 animate-in fade-in",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PollCharts, { poll })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2 pt-1",
										children: poll.options.map((opt) => {
											const count = opt.votes || 0;
											const pct = total > 0 ? Math.round(count / total * 100) : 0;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "relative",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: isClosed || pollVotingLoading === opt.id,
													onClick: () => handleVote(poll.id, opt.id),
													className: `w-full p-3 rounded-xl border text-left flex items-center justify-between text-xs transition-all relative overflow-hidden group ${isClosed ? "bg-slate-50 border-slate-200 cursor-default" : "bg-white hover:border-red-400 border-slate-200 active:scale-[0.99]"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "absolute inset-y-0 left-0 bg-amber-100/70 group-hover:bg-amber-200/60 transition-all duration-500 pointer-events-none",
															style: { width: `${pct}%` }
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "relative z-10 font-semibold text-slate-800 flex items-center gap-2",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.text })
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "relative z-10 flex items-center gap-2 font-bold tabular-nums",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-amber-900",
																children: [pct, "%"]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-slate-400 text-[11px]",
																children: [
																	"(",
																	count,
																	" votes)"
																]
															})]
														})
													]
												})
											}, opt.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2.5 border-t border-slate-100 text-[11px] text-slate-500",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "tabular-nums font-medium",
												children: [
													"Total Participation: ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: total }),
													" votes"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-slate-400" }),
													"Deadline: ",
													new Date(poll.deadline).toLocaleDateString()
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 flex-wrap",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => togglePollChart(poll.id),
													className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition active:scale-95 shadow-2xs ${expandedChartPollIds[poll.id] || pollViewMode === "charts" ? "bg-purple-100 text-purple-900 border-purple-300" : "bg-purple-50 hover:bg-purple-100 text-purple-800 border-purple-200"}`,
													title: "Display interactive Recharts bar and pie chart",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "w-3.5 h-3.5 text-purple-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: expandedChartPollIds[poll.id] || pollViewMode === "charts" ? "Hide Chart" : "View Recharts" })]
												}),
												!isClosed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleSendPollReminder(poll),
													disabled: pollReminderSendingId === poll.id,
													className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-800 border border-red-200/90 text-xs font-bold transition active:scale-95 disabled:opacity-50 shadow-2xs",
													title: "Send a 24-hour deadline reminder notification to all members",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3.5 h-3.5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pollReminderSendingId === poll.id ? "Sending..." : "Send 24h Reminder" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleSharePollToChat(poll),
													disabled: sharingPollId === poll.id,
													className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/90 text-xs font-bold transition active:scale-95 disabled:opacity-50 self-start sm:self-auto shadow-2xs",
													title: "Share poll decision & results into WhatsApp-style community chat",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sharingPollId === poll.id ? "Sharing to Chat..." : "Share Results to Chat" })]
												})
											]
										})]
									})
								]
							}, poll.id);
						})
					})
				]
			}),
			activeTab === "discussions" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-semibold text-slate-600",
						children: "Community Mandali Topics"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							if (!isLoggedIn) onOpenAuth();
							else setShowCreateDiscussion(true);
						},
						className: "flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Start Discussion" })]
					})]
				}), discussions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: MessageSquare,
					title: "No discussions started yet.",
					description: "No community topics have been posted yet. Start a discussion on pooja preparations, volunteer assignments, or village arrangements.",
					actionText: "Start First Discussion",
					onAction: () => {
						if (!isLoggedIn) onOpenAuth();
						else setShowCreateDiscussion(true);
					},
					className: "my-6"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: discussions.map((topic) => {
						const isExpanded = expandedDiscussionId === topic.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 sm:p-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded",
														children: topic.category
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-400",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-slate-500",
														children: ["By ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: topic.authorName })]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-base font-bold text-slate-900",
												children: topic.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-slate-600 leading-relaxed",
												children: topic.description
											}),
											topic.mediaUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2.5 rounded-xl overflow-hidden",
												children: topic.mediaType === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
													src: topic.mediaUrl,
													controls: true,
													playsInline: true,
													className: "max-h-64 w-full rounded-xl bg-black"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: topic.mediaUrl,
													alt: topic.title,
													referrerPolicy: "no-referrer",
													className: "max-h-64 w-full object-cover rounded-xl border border-slate-200"
												})
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setExpandedDiscussionId(isExpanded ? null : topic.id),
										className: "p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100",
										title: isExpanded ? "Collapse thread" : "Expand replies",
										children: isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between pt-2 border-t border-slate-100 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => setExpandedDiscussionId(isExpanded ? null : topic.id),
										className: "text-red-600 font-semibold hover:underline flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [topic.replyCount || 0, " Replies"] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-slate-400 tabular-nums",
										children: new Date(topic.createdAt).toLocaleDateString()
									})]
								}),
								isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 pt-3 border-t border-slate-100 space-y-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: replyText,
											onChange: (e) => setReplyText(e.target.value),
											placeholder: "Write a response to this topic...",
											className: "flex-1 text-xs p-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleAddReply(topic.id),
											className: "p-2 rounded-xl bg-red-600 text-white hover:bg-red-700 shadow-xs",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" })
										})]
									})
								})
							]
						}, topic.id);
					})
				})]
			}),
			showCreatePoll && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl bg-white shadow-2xl p-5 border border-slate-200 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "Create New Decision Poll"
						}),
						pollSubmitError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700",
							children: pollSubmitError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleCreatePollSubmit,
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: ["Question ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: pollQuestion,
									onChange: (e) => setPollQuestion(e.target.value),
									placeholder: "e.g. When should we organize the volunteer meeting?",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: "Description (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 2,
									value: pollDesc,
									onChange: (e) => setPollDesc(e.target.value),
									placeholder: "Add details for members...",
									className: "w-full text-xs p-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: ["Voting Options (Minimum 2) ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [pollOptions.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										required: true,
										value: opt,
										onChange: (e) => {
											const copy = [...pollOptions];
											copy[idx] = e.target.value;
											setPollOptions(copy);
										},
										placeholder: `Option ${idx + 1}`,
										className: "w-full text-xs p-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
									}, idx)), pollOptions.length < 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPollOptions([...pollOptions, ""]),
										className: "text-xs font-semibold text-red-600 hover:underline",
										children: "+ Add another option"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between mb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-bold text-slate-700",
											children: "Voting Deadline"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-semibold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200",
											children: "⏰ 24h Reminder Enabled"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										value: pollDeadline,
										onChange: (e) => setPollDeadline(e.target.value),
										className: "w-full text-xs p-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 mt-2 flex-wrap",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] text-slate-500 font-medium",
												children: "Quick presets:"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													const d = new Date(Date.now() + 864e5);
													setPollDeadline(d.toISOString().slice(0, 10));
												},
												className: "px-2 py-0.5 rounded-lg text-[10px] font-bold bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 transition",
												children: "24 Hours (Demo Alert)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													const d = new Date(Date.now() + 2592e5);
													setPollDeadline(d.toISOString().slice(0, 10));
												},
												className: "px-2 py-0.5 rounded-lg text-[10px] font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition",
												children: "3 Days"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													const d = new Date(Date.now() + 6048e5);
													setPollDeadline(d.toISOString().slice(0, 10));
												},
												className: "px-2 py-0.5 rounded-lg text-[10px] font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition",
												children: "7 Days"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-slate-500 mt-1.5",
										children: "Members receive an automated notification alert 24 hours prior to the voting deadline."
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2.5 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowCreatePoll(false),
										className: "w-1/2 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "w-1/2 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs",
										children: "Publish Poll"
									})]
								})
							]
						})
					]
				})
			}),
			showCreateDiscussion && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl bg-white shadow-2xl p-5 border border-slate-200 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "Start Committee Discussion"
						}),
						discSubmitError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700",
							children: discSubmitError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleCreateDiscussionSubmit,
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: ["Topic Title ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: discTitle,
									onChange: (e) => setDiscTitle(e.target.value),
									placeholder: "e.g. Mandapa lighting and sound arrangement plan",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: "Category"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: discCategory,
									onChange: (e) => setDiscCategory(e.target.value),
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-white",
									children: DISCUSSION_CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: cat,
										children: cat
									}, cat))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: ["Description / Points for Discussion ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 4,
									required: true,
									value: discContent,
									onChange: (e) => setDiscContent(e.target.value),
									placeholder: "Explain what the committee needs to discuss or organize...",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: "Attach Photo / Video URL (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "url",
									value: discMediaUrl,
									onChange: (e) => setDiscMediaUrl(e.target.value),
									placeholder: "https://example.com/festival-photo.jpg or video link",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 font-mono"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2.5 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowCreateDiscussion(false),
										className: "w-1/2 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "w-1/2 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs",
										children: "Start Discussion"
									})]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmModal, {
				isOpen: !!pollToCloseId,
				title: "Finalize Decision Poll",
				message: "Are you sure you want to finalize this decision poll? Once closed, further voting will be locked and results will be permanently archived.",
				confirmLabel: "Finalize & Lock",
				cancelLabel: "Keep Open",
				isDestructive: false,
				onConfirm: handleConfirmClosePoll,
				onCancel: () => setPollToCloseId(null)
			})
		]
	});
};
//#endregion
//#region src/views/AnnouncementsView.tsx
var CATEGORIES$1 = [
	"Urgent Notice",
	"Meeting Announcement",
	"Pooja Schedule",
	"Festival Timings",
	"Volunteer Requirement",
	"Cultural Program",
	"Prasada Information",
	"General Notice"
];
var AnnouncementsView = ({ announcements = [], onOpenAuth, onOpenUrgentAlert }) => {
	const { currentUser, isLoggedIn } = useAuth();
	const [showModal, setShowModal] = (0, import_react.useState)(false);
	const [activeTab, setActiveTab] = (0, import_react.useState)("all");
	const [title, setTitle] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)(CATEGORIES$1[0]);
	const [content, setContent] = (0, import_react.useState)("");
	const [isPinned, setIsPinned] = (0, import_react.useState)(false);
	const [isUrgent, setIsUrgent] = (0, import_react.useState)(false);
	const [isScheduledEvent, setIsScheduledEvent] = (0, import_react.useState)(false);
	const [eventDate, setEventDate] = (0, import_react.useState)("");
	const [eventLocation, setEventLocation] = (0, import_react.useState)("Ganesh Mandapa, H. Hosahalli");
	const [announcementImage, setAnnouncementImage] = (0, import_react.useState)("");
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [reminderSendingId, setReminderSendingId] = (0, import_react.useState)(null);
	const [reminderFeedback, setReminderFeedback] = (0, import_react.useState)(null);
	const [sendPushNotification, setSendPushNotification] = (0, import_react.useState)(true);
	const [publishError, setPublishError] = (0, import_react.useState)(null);
	const [announcementToDeleteId, setAnnouncementToDeleteId] = (0, import_react.useState)(null);
	const handleOpenPublish = () => {
		if (!isLoggedIn) {
			onOpenAuth();
			return;
		}
		const tomorrow = new Date(Date.now() + 864e5);
		tomorrow.setMinutes(0);
		const tzOffset = tomorrow.getTimezoneOffset() * 6e4;
		const localISOTime = new Date(tomorrow.getTime() - tzOffset).toISOString().slice(0, 16);
		setEventDate(localISOTime);
		setPublishError(null);
		setShowModal(true);
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		setIsSubmitting(true);
		setPublishError(null);
		try {
			await createAnnouncement({
				title: title.trim(),
				category,
				content: content.trim(),
				authorId: currentUser.uid,
				authorName: currentUser.fullName || "Mandali Member",
				isPinned,
				isUrgent,
				priority: isUrgent ? "urgent" : isPinned ? "high" : "normal",
				isEvent: isScheduledEvent,
				eventDate: isScheduledEvent && eventDate ? new Date(eventDate).toISOString() : void 0,
				eventLocation: isScheduledEvent ? eventLocation.trim() || "Ganesh Mandapa, H. Hosahalli" : void 0,
				imageUrl: announcementImage || void 0
			}, currentUser.uid, currentUser.fullName || "Mandali Member");
			if (sendPushNotification || isUrgent) try {
				await broadcastUrgentPushNotification({
					title: isUrgent ? `🚨 URGENT: ${title.trim()}` : title.trim(),
					body: content.trim().slice(0, 180),
					priority: isUrgent ? "urgent" : isPinned ? "high" : "normal",
					topic: isUrgent ? "urgent" : "announcements",
					link: "announcements",
					senderId: currentUser.uid,
					senderName: currentUser.fullName || "Mandali Admin"
				});
			} catch {}
			setShowModal(false);
			setTitle("");
			setContent("");
			setAnnouncementImage("");
			setIsPinned(false);
			setIsUrgent(false);
			setIsScheduledEvent(false);
		} catch (err) {
			setPublishError(err?.message || "Failed to publish announcement. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};
	const handleDelete = (id) => {
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		setAnnouncementToDeleteId(id);
	};
	const confirmDeleteAnnouncement = async () => {
		if (!currentUser || !announcementToDeleteId) return;
		try {
			await deleteAnnouncement(announcementToDeleteId, currentUser.uid, currentUser.fullName || "Mandali Member");
			setReminderFeedback("Announcement deleted successfully.");
			setTimeout(() => setReminderFeedback(null), 3e3);
		} catch (err) {
			setReminderFeedback("Could not delete announcement: " + (err?.message || "Check connection"));
			setTimeout(() => setReminderFeedback(null), 4e3);
		} finally {
			setAnnouncementToDeleteId(null);
		}
	};
	const handleTrigger24hReminder = async (item) => {
		if (!item.eventDate) return;
		setReminderSendingId(item.id);
		try {
			await sendManualReminder({
				id: item.id,
				type: "event",
				title: item.title,
				deadlineOrDate: item.eventDate,
				location: item.eventLocation
			});
			setReminderFeedback(`24-hour reminder dispatched for "${item.title}"!`);
			setTimeout(() => setReminderFeedback(null), 4e3);
		} catch (err) {
			setReminderFeedback("Failed to send reminder: " + err.message);
			setTimeout(() => setReminderFeedback(null), 4e3);
		} finally {
			setReminderSendingId(null);
		}
	};
	const isAnnouncementUrgent = (a) => {
		return a.priority === "urgent" || a.isUrgent === true || a.category === "Urgent Notice" || a.category === "Volunteer Requirement" || a.title.toLowerCase().includes("urgent") || a.title.toLowerCase().includes("emergency");
	};
	const filteredAnnouncements = (0, import_react.useMemo)(() => {
		if (activeTab === "urgent") return announcements.filter(isAnnouncementUrgent);
		if (activeTab === "events") return announcements.filter((a) => !!a.eventDate);
		if (activeTab === "pinned") return announcements.filter((a) => a.isPinned);
		return announcements;
	}, [announcements, activeTab]);
	const urgentCount = announcements.filter(isAnnouncementUrgent).length;
	const scheduledEventsCount = announcements.filter((a) => !!a.eventDate).length;
	const pinnedCount = announcements.filter((a) => a.isPinned).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 pb-12 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight",
						children: "Community Notices & Events"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "px-2 py-0.5 rounded-full bg-red-100 text-red-800 text-[11px] font-bold",
						children: "Village Board"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: "Pooja schedules, scheduled community events, volunteer calls, and 24h reminders (all members can publish)"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: handleOpenPublish,
					className: "flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold shadow-xs transition active:scale-95 self-start sm:self-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[2.5]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Publish Notice or Event" })]
				})]
			}),
			reminderFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 bg-emerald-50 border border-emerald-300 rounded-2xl text-xs font-bold text-emerald-900 flex items-center gap-2 animate-in fade-in",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: reminderFeedback })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("all"),
						className: `px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === "all" ? "bg-slate-900 text-white shadow-2xs" : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"}`,
						children: [
							"All Notices (",
							announcements.length,
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("urgent"),
						className: `px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${activeTab === "urgent" ? "bg-red-600 text-white shadow-2xs" : "bg-white text-red-700 hover:text-red-900 border border-red-200 hover:bg-red-50"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"🚨 Urgent Alerts (",
							urgentCount,
							")"
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("events"),
						className: `px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${activeTab === "events" ? "bg-blue-700 text-white shadow-2xs" : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Scheduled Events (",
							scheduledEventsCount,
							")"
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab("pinned"),
						className: `px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${activeTab === "pinned" ? "bg-amber-600 text-white shadow-2xs" : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Pinned (",
							pinnedCount,
							")"
						] })]
					})
				]
			}),
			filteredAnnouncements.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: Megaphone,
				title: activeTab === "urgent" ? "No active urgent alerts at this time." : activeTab === "events" ? "No scheduled community events yet." : "No announcements published yet.",
				description: activeTab === "urgent" ? "All emergency announcements and volunteer calls for H. Hosahalli will appear here." : activeTab === "events" ? "Schedule pooja times, volunteer gatherings, or cultural programs with automated 24-hour reminders." : "Mandali members can post pooja schedules, meeting minutes, and volunteer alerts for H. Hosahalli.",
				actionText: "Publish First Notice or Event",
				onAction: handleOpenPublish,
				className: "my-6"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: filteredAnnouncements.map((item) => {
					const isUrgentNotice = isAnnouncementUrgent(item);
					const hasEvent = !!item.eventDate;
					const now = Date.now();
					const eventTime = hasEvent ? new Date(item.eventDate).getTime() : 0;
					const diffHours = (eventTime - now) / 36e5;
					const isWithin24h = diffHours > 0 && diffHours <= 24;
					const isPast = eventTime > 0 && eventTime < now;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-5 bg-white rounded-2xl border transition-all ${isUrgentNotice ? "border-red-400 bg-gradient-to-r from-red-50/70 via-white to-amber-50/50 shadow-md ring-1 ring-red-400/40" : hasEvent ? isWithin24h ? "border-amber-400 bg-gradient-to-r from-amber-50/50 via-white to-orange-50/40 shadow-xs ring-1 ring-amber-300" : "border-blue-200/90 shadow-2xs" : item.isPinned ? "border-amber-300 bg-amber-50/20 shadow-xs" : "border-slate-200/90 shadow-2xs"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 flex-wrap",
										children: [
											isUrgentNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-red-700 bg-red-100 px-2 py-0.5 rounded border border-red-300 animate-pulse",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3 h-3 text-red-600" }), "Urgent Notice"]
											}),
											item.isPinned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "w-3 h-3 text-amber-700" }), "Pinned Notice"]
											}),
											hasEvent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-blue-800 bg-blue-100 px-2 py-0.5 rounded",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3 h-3 text-blue-600" }), "Community Event"]
											}),
											isWithin24h && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-500 text-white animate-pulse",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }), "Tomorrow · 24h Reminder Active"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-red-700",
												children: item.category
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base sm:text-lg font-bold text-slate-900",
										children: item.title
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 shrink-0",
									children: [isUrgentNotice && onOpenUrgentAlert && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onOpenUrgentAlert({
											id: item.id,
											title: item.title,
											body: item.content,
											priority: "urgent",
											category: item.category,
											senderName: item.authorName,
											sentAt: item.createdAt,
											link: "announcements"
										}),
										className: "px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold transition flex items-center gap-1 shadow-xs cursor-pointer active:scale-95",
										title: "Open Urgent Alert Overlay",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Alert View" })]
									}), isLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => handleDelete(item.id),
										className: "p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition",
										title: "Delete notice",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
									})]
								})]
							}),
							hasEvent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3.5 p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-2 rounded-lg bg-blue-600 text-white shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-bold text-slate-900 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											new Date(item.eventDate).toLocaleDateString([], {
												weekday: "short",
												month: "short",
												day: "numeric",
												year: "numeric"
											}),
											" ",
											"at",
											" ",
											new Date(item.eventDate).toLocaleTimeString([], {
												hour: "2-digit",
												minute: "2-digit"
											})
										] }), isPast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-slate-500 font-normal",
											children: "(Event Concluded)"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-slate-600 flex items-center gap-1 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.eventLocation || "Ganesh Mandapa, H. Hosahalli" })]
									})] })]
								}), !isPast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => handleTrigger24hReminder(item),
									disabled: reminderSendingId === item.id,
									className: "inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-lg bg-white hover:bg-blue-100 text-blue-900 border border-blue-300 transition shadow-2xs self-start sm:self-auto disabled:opacity-50",
									title: "Dispatch an automated reminder notification to all members now",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3 h-3 text-blue-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: reminderSendingId === item.id ? "Sending..." : "Send 24h Reminder" })]
								})]
							}),
							item.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 rounded-2xl overflow-hidden border border-slate-200/80 shadow-2xs max-h-72",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: item.imageUrl,
									alt: item.title,
									className: "w-full h-full max-h-72 object-cover"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line",
								children: item.content
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1 font-medium text-slate-600",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-3 h-3 text-slate-400" }),
										"Published by ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.authorName })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }),
										new Date(item.createdAt).toLocaleDateString([], {
											month: "short",
											day: "numeric",
											year: "numeric"
										}),
										" ",
										"at",
										" ",
										new Date(item.createdAt).toLocaleTimeString([], {
											hour: "2-digit",
											minute: "2-digit"
										})
									]
								})]
							})
						]
					}, item.id);
				})
			}),
			showModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-lg rounded-2xl bg-white shadow-2xl p-5 border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold text-slate-900",
								children: isScheduledEvent ? "Schedule Community Event" : "Publish Mandali Notice"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] bg-red-100 text-red-800 px-2 py-0.5 rounded-full font-semibold",
								children: "Member Action"
							})]
						}),
						publishError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700",
							children: publishError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit,
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: ["Title ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: title,
									onChange: (e) => setTitle(e.target.value),
									placeholder: "e.g. Mahapooja Timings & Prasada Distribution",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: "Category"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: category,
									onChange: (e) => setCategory(e.target.value),
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-white",
									children: CATEGORIES$1.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c,
										children: c
									}, c))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-amber-50/60 rounded-xl border border-amber-200 space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											id: "scheduleEvent",
											checked: isScheduledEvent,
											onChange: (e) => setIsScheduledEvent(e.target.checked),
											className: "w-4 h-4 text-red-600 rounded border-slate-300"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											htmlFor: "scheduleEvent",
											className: "text-xs text-slate-800 font-bold cursor-pointer flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Schedule as Community Event (24h Automated Reminder)" })]
										})]
									}), isScheduledEvent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 pt-2 border-t border-amber-200/60",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: ["Event Date & Time ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-red-600",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "datetime-local",
												required: isScheduledEvent,
												value: eventDate,
												onChange: (e) => setEventDate(e.target.value),
												className: "w-full text-xs p-2 rounded-xl border border-slate-300 bg-white"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-[11px] font-bold text-slate-700 mb-1",
												children: "Location in Village"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: eventLocation,
												onChange: (e) => setEventLocation(e.target.value),
												placeholder: "e.g. Ganesh Mandapa, Main Temple Street, H. Hosahalli",
												className: "w-full text-xs p-2 rounded-xl border border-slate-300 bg-white"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] text-amber-800 leading-tight",
												children: "⏰ Automated reminder notification will be dispatched to all members 24 hours before this scheduled event starts."
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: ["Details & Content ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 4,
									required: true,
									value: content,
									onChange: (e) => setContent(e.target.value),
									placeholder: "Provide complete details, timings, volunteers needed, location in H. Hosahalli...",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageGalleryPicker, {
									value: announcementImage,
									onChange: setAnnouncementImage,
									label: "Event Photo / Banner (Optional)",
									helperText: "Select a photo directly from your device gallery",
									shape: "banner"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										id: "pinNotice",
										checked: isPinned,
										onChange: (e) => setIsPinned(e.target.checked),
										className: "w-4 h-4 text-red-600 rounded border-slate-300"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "pinNotice",
										className: "text-xs text-slate-700 font-medium cursor-pointer",
										children: "Pin this notice to the top of announcements"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-gradient-to-r from-red-100 to-rose-50 border border-red-300 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-red-600 shrink-0 animate-bounce" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "isUrgentAlert",
											className: "text-xs text-red-950 font-black block cursor-pointer",
											children: "Mark as Critical / Urgent Alert"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-red-700 block",
											children: "Triggers instant Urgent Alert Overlay beacon across community screens"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										id: "isUrgentAlert",
										checked: isUrgent,
										onChange: (e) => {
											setIsUrgent(e.target.checked);
											if (e.target.checked) setSendPushNotification(true);
										},
										className: "w-4 h-4 text-red-600 rounded border-red-300"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4 text-red-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "sendPush",
											className: "text-xs text-red-950 font-bold block cursor-pointer",
											children: "Send Real-Time Push Notification (FCM)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-red-700 block",
											children: "Dispatches instant alert chime & device notification to all village members"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										id: "sendPush",
										checked: sendPushNotification,
										onChange: (e) => setSendPushNotification(e.target.checked),
										className: "w-4 h-4 text-red-600 rounded border-slate-300"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2.5 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowModal(false),
										className: "w-1/2 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isSubmitting,
										className: "w-1/2 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs disabled:opacity-50",
										children: isSubmitting ? "Publishing..." : isScheduledEvent ? "Schedule Event" : "Publish Notice"
									})]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmModal, {
				isOpen: !!announcementToDeleteId,
				title: "Delete Announcement",
				message: "Are you sure you want to delete this announcement for everyone in the mandali? This action cannot be undone.",
				confirmLabel: "Delete Notice",
				cancelLabel: "Keep Notice",
				isDestructive: true,
				onConfirm: confirmDeleteAnnouncement,
				onCancel: () => setAnnouncementToDeleteId(null)
			})
		]
	});
};
//#endregion
//#region src/views/IssuesView.tsx
var CATEGORIES = [
	"Electricity Problem",
	"Decoration Problem",
	"Sound & Audio Problem",
	"Cleaning Problem",
	"Water Supply Problem",
	"Safety Concern",
	"Event / Stage Problem",
	"Other"
];
var IssuesView = ({ issues = [], onOpenAuth }) => {
	const { currentUser, isLoggedIn, isAdmin } = useAuth();
	const [showModal, setShowModal] = (0, import_react.useState)(false);
	const [title, setTitle] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)(CATEGORIES[0]);
	const [description, setDescription] = (0, import_react.useState)("");
	const [priority, setPriority] = (0, import_react.useState)("medium");
	const [imageUrl, setImageUrl] = (0, import_react.useState)("");
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [filterStatus, setFilterStatus] = (0, import_react.useState)("all");
	const [issueError, setIssueError] = (0, import_react.useState)(null);
	const [updatingId, setUpdatingId] = (0, import_react.useState)(null);
	const [adminResponseText, setAdminResponseText] = (0, import_react.useState)("");
	const [newStatus, setNewStatus] = (0, import_react.useState)("in_progress");
	const filteredIssues = issues.filter((iss) => {
		if (filterStatus === "all") return true;
		return iss.status === filterStatus;
	});
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!currentUser) {
			onOpenAuth();
			return;
		}
		setIsSubmitting(true);
		setIssueError(null);
		try {
			await reportIssue({
				reportedBy: currentUser.uid,
				reporterName: currentUser.fullName,
				reporterPhone: currentUser.mobileNumber,
				title: title.trim(),
				category,
				description: description.trim(),
				priority,
				imageUrl: imageUrl.trim() || void 0
			});
			setShowModal(false);
			setTitle("");
			setDescription("");
			setImageUrl("");
		} catch (err) {
			setIssueError(err?.message || "Failed to submit issue report. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};
	const handleAdminUpdateStatus = async (issue) => {
		if (!isAdmin) return;
		try {
			setIssueError(null);
			await updateIssueStatus(issue.id, newStatus, adminResponseText.trim(), issue.reportedBy, currentUser?.uid || "admin", currentUser?.fullName || "Admin");
			setUpdatingId(null);
			setAdminResponseText("");
		} catch (err) {
			setIssueError(err?.message || "Failed to update issue status. Please try again.");
			setTimeout(() => setIssueError(null), 4e3);
		}
	};
	const getStatusBadge = (status) => {
		switch (status) {
			case "open": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hourglass, { className: "w-3 h-3 text-amber-700" }), "OPEN"]
			});
			case "in_progress": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-blue-800 bg-blue-100 px-2 py-0.5 rounded",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3 text-blue-700" }), "IN PROGRESS"]
			});
			case "resolved": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3 text-emerald-700" }), "RESOLVED"]
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 pb-12 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight",
					children: "Community Issue Reporting"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: "Report electricity, cleaning, sound, or stage issues for quick mandali resolution"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => {
						if (!isLoggedIn) onOpenAuth();
						else setShowModal(true);
					},
					className: "flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-xs self-start sm:self-auto transition active:scale-95",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Report New Problem" })]
				})]
			}),
			issueError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center justify-between gap-3 animate-in fade-in",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: issueError }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setIssueError(null),
					className: "text-red-500 hover:text-red-700 font-bold px-1.5 py-0.5",
					children: "✕"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit",
				children: [
					"all",
					"open",
					"in_progress",
					"resolved"
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setFilterStatus(s),
					className: `px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-colors ${filterStatus === s ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"}`,
					children: s.replace("_", " ")
				}, s))
			}),
			issues.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: CircleAlert,
				title: "No issues reported yet.",
				description: "Everything is currently running smoothly! Members can report any mandapa or festival issues using the button above.",
				actionText: "Report an Issue",
				onAction: () => {
					if (!isLoggedIn) onOpenAuth();
					else setShowModal(true);
				},
				className: "my-6"
			}) : filteredIssues.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-12 text-center text-xs text-slate-500",
				children: [
					"No reports found under \"",
					filterStatus,
					"\"."
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: filteredIssues.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										getStatusBadge(item.status),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-slate-700",
											children: item.category
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-slate-400",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-[10px] font-bold uppercase tracking-wider ${item.priority === "high" ? "text-red-700" : item.priority === "medium" ? "text-amber-700" : "text-slate-500"}`,
											children: [item.priority, " Priority"]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-bold text-slate-900",
									children: item.title
								})]
							}), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setUpdatingId(updatingId === item.id ? null : item.id);
									setNewStatus(item.status);
									setAdminResponseText(item.adminResponse || "");
								},
								className: "px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-red-700 bg-slate-50 hover:bg-red-50 border border-slate-200 rounded-lg shrink-0",
								children: "Manage Status"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-slate-700 leading-relaxed",
							children: item.description
						}),
						item.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.imageUrl,
								alt: "Issue photo",
								referrerPolicy: "no-referrer",
								className: "max-h-48 rounded-xl object-cover border border-slate-200 shadow-2xs"
							})
						}),
						item.adminResponse && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-red-700 block text-[11px] uppercase tracking-wider",
								children: "Committee Action / Response"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-slate-700 leading-relaxed",
								children: item.adminResponse
							})]
						}),
						updatingId === item.id && isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl space-y-2.5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-slate-900 block",
									children: "Update Problem Status & Add Response"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex gap-2",
									children: [
										"open",
										"in_progress",
										"resolved"
									].map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setNewStatus(st),
										className: `px-3 py-1 text-xs font-semibold rounded-lg capitalize border ${newStatus === st ? "bg-red-600 text-white border-red-600" : "bg-white text-slate-700 border-slate-300"}`,
										children: st.replace("_", " ")
									}, st))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: adminResponseText,
									onChange: (e) => setAdminResponseText(e.target.value),
									placeholder: "e.g. Electrician sent to Main Mandapa...",
									className: "w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2 justify-end",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setUpdatingId(null),
										className: "px-3 py-1 rounded-md border border-slate-300 text-slate-600",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => handleAdminUpdateStatus(item),
										className: "px-3 py-1 rounded-md bg-red-600 text-white font-bold",
										children: "Save Status"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1 font-medium text-slate-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-3 h-3" }),
									"Reported by ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.reporterName })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }), new Date(item.createdAt).toLocaleDateString([], {
									month: "short",
									day: "numeric"
								})]
							})]
						})
					]
				}, item.id))
			}),
			showModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl bg-white shadow-2xl p-5 border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold text-slate-900",
							children: "Report Problem or Concern"
						}),
						issueError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold",
							children: issueError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit,
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: ["Problem Title ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: title,
									onChange: (e) => setTitle(e.target.value),
									placeholder: "e.g. Stage floodlights not working on left wing",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: "Category"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: category,
									onChange: (e) => setCategory(e.target.value),
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 bg-white",
									children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c,
										children: c
									}, c))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: "Urgency / Priority"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-3 gap-2",
									children: [
										"low",
										"medium",
										"high"
									].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPriority(p),
										className: `py-1.5 text-xs font-bold capitalize rounded-lg border ${priority === p ? p === "high" ? "bg-red-600 text-white border-red-600" : p === "medium" ? "bg-amber-600 text-white border-amber-600" : "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-700 border-slate-200"}`,
										children: p
									}, p))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: ["Description & Location ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 3,
									required: true,
									value: description,
									onChange: (e) => setDescription(e.target.value),
									placeholder: "Describe exact location in H. Hosahalli, what needs fixing...",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: "Photo URL (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "url",
									value: imageUrl,
									onChange: (e) => setImageUrl(e.target.value),
									placeholder: "https://example.com/issue-photo.jpg",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2.5 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowModal(false),
										className: "w-1/2 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isSubmitting,
										className: "w-1/2 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-xs disabled:opacity-50",
										children: isSubmitting ? "Submitting..." : "Submit Issue"
									})]
								})
							]
						})
					]
				})
			})
		]
	});
};
//#endregion
//#region src/views/ProfileView.tsx
var DEVOTIONAL_AVATARS = [
	{
		label: "Ganesh Gold",
		url: "https://images.unsplash.com/photo-1567591974584-f1832d9e605d?auto=format&fit=crop&w=200&q=80"
	},
	{
		label: "Murti Blessing",
		url: "https://images.unsplash.com/photo-1599818817757-d35272a08342?auto=format&fit=crop&w=200&q=80"
	},
	{
		label: "Temple Light",
		url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=200&q=80"
	},
	{
		label: "Festive Diya",
		url: "https://images.unsplash.com/photo-1605371924599-2d0365da1ae0?auto=format&fit=crop&w=200&q=80"
	}
];
var AVAILABLE_AREAS = [
	"Pooja & Rituals",
	"Prasada Distribution",
	"Stage & Decoration",
	"Sound & Lighting",
	"Cultural Programs",
	"Finance & Accounts",
	"Crowd & Queue Management",
	"Youth Volunteer"
];
var ProfileView = ({ onOpenAuth, onOpenJoin, onNavigate }) => {
	const { currentUser, isLoggedIn, isMember, logout, updateUserSession, rejoinMandaliSession, switchRoleForTesting } = useAuth();
	const { theme, resolvedTheme, isDark, isGlass, setTheme, toggleTheme, availableThemes } = useTheme();
	const [showThemeModal, setShowThemeModal] = (0, import_react.useState)(false);
	const [fullName, setFullName] = (0, import_react.useState)(currentUser?.fullName || "");
	const [villageAddress, setVillageAddress] = (0, import_react.useState)(currentUser?.villageAddress || "");
	const [bio, setBio] = (0, import_react.useState)(currentUser?.bio || "");
	const [avatarUrl, setAvatarUrl] = (0, import_react.useState)(currentUser?.avatarUrl || "");
	const [isPhonePublic, setIsPhonePublic] = (0, import_react.useState)(currentUser?.isPhonePublic || false);
	const [selectedAreas, setSelectedAreas] = (0, import_react.useState)(currentUser?.areasOfInterest || []);
	const [isSaving, setIsSaving] = (0, import_react.useState)(false);
	const [savedSuccess, setSavedSuccess] = (0, import_react.useState)(false);
	const [profileError, setProfileError] = (0, import_react.useState)(null);
	const [showQRModal, setShowQRModal] = (0, import_react.useState)(false);
	const [showExitModal, setShowExitModal] = (0, import_react.useState)(false);
	const [isRejoining, setIsRejoining] = (0, import_react.useState)(false);
	const [rejoinSuccess, setRejoinSuccess] = (0, import_react.useState)(false);
	const [pushStatus, setPushStatus] = (0, import_react.useState)(() => getNotificationSubscriptionState());
	const [isRegisteringPush, setIsRegisteringPush] = (0, import_react.useState)(false);
	const [pushFeedback, setPushFeedback] = (0, import_react.useState)(null);
	const [testOverlayAlert, setTestOverlayAlert] = (0, import_react.useState)(null);
	const handleTogglePushNotifications = async () => {
		setIsRegisteringPush(true);
		setPushFeedback(null);
		try {
			if (!pushStatus.isEnabled) {
				const res = await registerPushNotifications(currentUser?.uid, currentUser?.fullName);
				if (res.success) {
					setPushStatus(getNotificationSubscriptionState());
					setPushFeedback("✅ Push notifications enabled! Device registered with Firebase Cloud Messaging.");
					playAlertChime();
				} else setPushFeedback(`⚠️ ${res.error || "Could not enable push notifications."}`);
			} else {
				localStorage.setItem("gmm_notifications_enabled", "false");
				setPushStatus(getNotificationSubscriptionState());
				setPushFeedback("Push notifications muted on this device.");
			}
		} finally {
			setIsRegisteringPush(false);
		}
	};
	const handleTestPushNotification = () => {
		playAlertChime();
		if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") try {
			new Notification("🕉️ Shri Ganesh Mitra Mandali (Test)", {
				body: "Real-time push notifications are active for urgent announcements and community updates!",
				icon: "/favicon.svg",
				badge: "/favicon.svg"
			});
		} catch {}
		setPushFeedback("🔔 Test alert triggered with temple chime and device notification!");
	};
	const memberProfile = currentUser ? {
		id: currentUser.uid,
		userId: currentUser.uid,
		fullName: currentUser.fullName,
		mobileNumber: currentUser.mobileNumber,
		avatarUrl: currentUser.avatarUrl,
		bio: currentUser.bio,
		villageAddress: currentUser.villageAddress,
		areasOfInterest: currentUser.areasOfInterest,
		isPhonePublic: currentUser.isPhonePublic,
		role: currentUser.role,
		joinedAt: currentUser.joinedAt || currentUser.createdAt || (/* @__PURE__ */ new Date()).toISOString()
	} : null;
	if (!isLoggedIn) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-16 text-center space-y-4 max-w-sm mx-auto animate-in fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 flex items-center justify-center mx-auto border border-red-200 dark:border-red-900/50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-8 h-8 stroke-[1.5]" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-bold text-[var(--text-primary)]",
				children: "Member Profile"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-[var(--text-muted)] leading-relaxed",
				children: "Sign in with your mobile number to view and manage your Ganesh Mitra Mandali membership profile and application settings."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-2 flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onOpenAuth,
					className: "w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs",
					children: "Sign In with Mobile"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onOpenJoin,
					className: "w-full py-2.5 rounded-xl border border-[var(--border-default)] text-[var(--text-secondary)] font-bold text-xs hover:bg-[var(--bg-surface-muted)] transition",
					children: "Apply to Join Mandali"
				})]
			})
		]
	});
	const toggleArea = (area) => {
		setSelectedAreas((prev) => prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]);
	};
	const handleSave = async (e) => {
		e.preventDefault();
		if (!currentUser) return;
		setIsSaving(true);
		try {
			const payload = {
				fullName: fullName.trim(),
				villageAddress: villageAddress.trim() || void 0,
				bio: bio.trim() || void 0,
				avatarUrl: avatarUrl.trim() || void 0,
				isPhonePublic,
				areasOfInterest: selectedAreas
			};
			await updateUserSession(payload);
			if (currentUser.isApproved) await updateProfile(currentUser.uid, payload);
			setSavedSuccess(true);
			setTimeout(() => setSavedSuccess(false), 2500);
		} catch (err) {
			setProfileError(err?.message || "Failed to update profile. Please try again.");
			setTimeout(() => setProfileError(null), 4e3);
		} finally {
			setIsSaving(false);
		}
	};
	const handleRejoin = async () => {
		setIsRejoining(true);
		setProfileError(null);
		try {
			await rejoinMandaliSession();
			setRejoinSuccess(true);
			setTimeout(() => setRejoinSuccess(false), 3e3);
		} catch (err) {
			setProfileError(err?.message || "Failed to rejoin mandali. Please check connection.");
			setTimeout(() => setProfileError(null), 4e3);
		} finally {
			setIsRejoining(false);
		}
	};
	const hasExited = !currentUser?.isApproved && (currentUser?.role === "public" || !!currentUser?.exitedAt);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 max-w-xl mx-auto pb-12 animate-in fade-in duration-300",
		children: [
			profileError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs font-semibold flex items-center justify-between gap-3 animate-in fade-in",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profileError }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setProfileError(null),
					className: "text-red-500 hover:text-red-700 font-bold px-2 py-0.5 rounded",
					children: "✕"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-6 bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-card)] shadow-2xs space-y-4 transition-colors duration-250",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [currentUser?.avatarUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: currentUser.avatarUrl,
							alt: currentUser.fullName,
							referrerPolicy: "no-referrer",
							className: "w-16 h-16 rounded-full object-cover ring-4 ring-amber-400/60 dark:ring-amber-500/50"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-16 h-16 rounded-full bg-gradient-to-br from-red-600 to-amber-600 text-white font-black text-xl flex items-center justify-center shadow-xs ring-4 ring-amber-400/60 dark:ring-amber-500/50",
							children: currentUser?.fullName?.[0]?.toUpperCase() || "M"
						}), currentUser?.role === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute -bottom-1 -right-1 p-1 rounded-full bg-amber-500 text-white shadow-xs",
							title: "Administrator",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3.5 h-3.5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-lg font-bold text-[var(--text-primary)] truncate",
								children: currentUser?.fullName
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-[var(--text-muted)] font-mono",
								children: ["+91 ", currentUser?.mobileNumber]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mt-1.5 flex-wrap",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${currentUser?.role === "admin" ? "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700" : isMember ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"}`,
										children: currentUser?.role === "admin" ? "Administrator" : isMember ? "Verified Member" : hasExited ? "Devotee (Exited Mandali)" : "Public Devotee"
									}),
									isMember && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowQRModal(true),
										className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 font-bold text-xs transition shadow-2xs cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCode, { className: "w-3.5 h-3.5 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "View Event QR Pass" })]
									}),
									isMember && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowExitModal(true),
										className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900/60 text-xs font-bold transition shadow-2xs cursor-pointer",
										title: "Exit from Ganesh Mitra Mandali as your wish",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-3.5 h-3.5 text-red-600 dark:text-red-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exit Mandali" })]
									})
								]
							})
						]
					})]
				})
			}),
			hasExited && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-300/80 dark:border-amber-700/60 rounded-3xl space-y-3 shadow-2xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2 rounded-2xl bg-amber-200/60 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 shrink-0 mt-0.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 flex-1 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold text-amber-950 dark:text-amber-200",
								children: "You are currently a Devotee / Visitor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-amber-900/85 dark:text-amber-300/85 leading-relaxed",
								children: currentUser?.exitedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									"You voluntarily exited from Ganesh Mitra Mandali on",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: new Date(currentUser.exitedAt).toLocaleDateString([], {
										month: "short",
										day: "numeric",
										year: "numeric"
									}) }),
									". You can edit your profile details below, or rejoin the mandali anytime as your wish!"
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: "You are browsing as a devotee visitor. You can edit your details or activate active mandali membership as your wish!" })
							})]
						})]
					}),
					rejoinSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-2.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 text-xs font-bold rounded-xl border border-emerald-300 dark:border-emerald-700 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-4 h-4 text-emerald-700 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Welcome back! You have rejoined Ganesh Mitra Mandali." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 pt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleRejoin,
							disabled: isRejoining,
							className: "px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-extrabold text-xs shadow-xs flex items-center gap-2 transition active:scale-95 disabled:opacity-50",
							children: isRejoining ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reactivating Membership..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rejoin Mandali as Active Member" })] })
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-card)] shadow-2xs space-y-5 transition-colors duration-250",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 border-b border-[var(--border-default)] pb-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center border border-amber-300/60 dark:border-amber-700/50",
								children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-5 h-5 text-amber-600" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-bold text-[var(--text-primary)]",
								children: "Theme & Appearance Settings"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-muted)]",
								children: "System-wide dark mode with CSS variables & preserved festival accents"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 shrink-0",
								children: isGlass ? "Liquid Glass Active" : isDark ? "Dark Mode Active" : "Light Mode Active"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowThemeModal(true),
								className: "p-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition flex items-center gap-1 shadow-xs cursor-pointer active:scale-95",
								title: "Open full Theme Palette Picker",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Palette, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "All Themes"
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-[var(--text-secondary)]",
									children: "Select Visual Theme"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px] text-[var(--text-muted)]",
									children: [availableThemes.length, " Devotional Styles Available"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
								children: availableThemes.map((t) => {
									const isSelected = resolvedTheme === t.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setTheme(t.id),
										className: `p-2.5 rounded-2xl border text-left transition relative flex flex-col justify-between h-20 cursor-pointer ${isSelected ? "border-amber-500 ring-2 ring-amber-500/40 bg-amber-500/10 shadow-xs" : "border-[var(--border-subtle)] hover:border-[var(--border-accent)] bg-[var(--bg-surface-muted)]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between w-full",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-5 h-5 rounded-lg border border-white/40 shadow-xs shrink-0",
													style: { background: t.swatchBg }
												}),
												isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "w-4 h-4 rounded-full bg-amber-600 text-white flex items-center justify-center text-[10px] font-bold",
													children: "✓"
												}),
												t.isGlass && !isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[8px] font-black uppercase text-sky-400 bg-sky-950/60 px-1 rounded",
													children: "Glass"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-bold text-[var(--text-primary)] truncate",
											children: t.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[9px] text-[var(--text-muted)] truncate",
											children: t.id === "glass" ? "Frosted Acrylic" : t.isDark ? "Dark Mode" : "Light Mode"
										})] })]
									}, t.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTheme("system"),
								className: `w-full p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${theme === "system" ? "bg-amber-500/15 border-amber-500 text-amber-700 dark:text-amber-300" : "border-[var(--border-subtle)] text-[var(--text-muted)] hover:bg-[var(--bg-surface-muted)]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Follow Device System OS Theme (Auto)" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-gradient-to-r from-sky-900/20 via-indigo-900/15 to-amber-900/20 border border-sky-400/30 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-bold text-[var(--text-primary)] flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-sky-400 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Liquid Glassmorphism Theme" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-muted)]",
								children: "Frosted acrylic surfaces with live backdrop blur, luminous border highlights, and vibrant spiritual ambient aura."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setTheme("glass"),
							className: `px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer active:scale-95 ${isGlass ? "bg-sky-500 text-white shadow-xs" : "bg-white/10 hover:bg-white/20 border border-sky-400/40 text-sky-300"}`,
							children: isGlass ? "Active" : "Try Glass"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold text-amber-950 dark:text-amber-300 flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Preserved Festival Accent Colors" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-amber-800 dark:text-amber-400 font-mono",
									children: "CSS Tokens"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed",
								children: "Theme variables smoothly transition surface and text contrast while retaining all authentic Indian cultural colors across navigation, badges, and festival highlights:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 p-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-4 h-4 rounded-full bg-[#EF4444] shrink-0 shadow-xs" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] leading-tight",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "block text-slate-900 dark:text-slate-100",
												children: "Crimson Red"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-500 dark:text-slate-400",
												children: "Primary CTA"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 p-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-4 h-4 rounded-full bg-[#F59E0B] shrink-0 shadow-xs" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] leading-tight",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "block text-slate-900 dark:text-slate-100",
												children: "Saffron Amber"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-500 dark:text-slate-400",
												children: "Festivals & Glow"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 p-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-4 h-4 rounded-full bg-[#EAB308] shrink-0 shadow-xs" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] leading-tight",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "block text-slate-900 dark:text-slate-100",
												children: "Temple Gold"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-500 dark:text-slate-400",
												children: "QR Event Passes"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 p-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-4 h-4 rounded-full bg-[#10B981] shrink-0 shadow-xs" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[10px] leading-tight",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "block text-slate-900 dark:text-slate-100",
												children: "Tulasi Emerald"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-500 dark:text-slate-400",
												children: "Verified Member"
											})]
										})]
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-card)] shadow-2xs space-y-4 transition-colors duration-250",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 border-b border-[var(--border-default)] pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0 shadow-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-5 h-5 animate-pulse" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-bold text-[var(--text-primary)]",
								children: "Firebase Real-Time Push Notifications"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-muted)]",
								children: "Receive instant alerts for urgent announcements, festival poojas, and community updates"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${pushStatus.isEnabled ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700" : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300 dark:border-slate-700"}`,
							children: pushStatus.isEnabled ? "● Active" : "○ Disabled"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[var(--bg-surface-muted)] border border-[var(--border-default)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-[var(--text-primary)]",
									children: "Device Push Channel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 uppercase",
									children: getDeviceType()
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-muted)]",
								children: pushStatus.isEnabled ? "Registered with Firebase Cloud Messaging (FCM). Emergency chimes and notice banners will ring on this device." : "Turn on notifications to never miss high-priority mandali broadcasts, emergencies, or meeting alerts."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap",
							children: [
								pushStatus.isEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleTestPushNotification,
									className: "px-3 py-2 rounded-xl text-xs font-bold bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 transition flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-95",
									title: "Trigger a test alert chime and system notification",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3.5 h-3.5 text-amber-600 animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Test Chime" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setTestOverlayAlert({
											id: `urgent_test_${Date.now()}`,
											title: "🚨 Special Visarjana Procession & Emergency Protocol",
											body: "All H. Hosahalli villagers and mandali volunteers please note: Evening pooja procession begins at 7:00 PM from Ganesh Mandapa. Emergency medical desk is stationed near the North arch. Please yield right of way to temple ratha.",
											priority: "urgent",
											category: "Urgent Announcement",
											senderName: currentUser?.fullName || "Mandali Administration",
											senderPhone: currentUser?.mobileNumber || "+91 98450 12345",
											sentAt: (/* @__PURE__ */ new Date()).toISOString(),
											link: "announcements"
										});
									},
									className: "px-3 py-2 rounded-xl text-xs font-bold bg-red-50 dark:bg-red-950/60 hover:bg-red-100 dark:hover:bg-red-900/60 text-red-900 dark:text-red-200 border border-red-300 dark:border-red-700 transition flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-95",
									title: "Preview the high-priority Urgent Alert Overlay",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3.5 h-3.5 text-red-600 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Preview Alert Overlay" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: isRegisteringPush,
									onClick: handleTogglePushNotifications,
									className: `px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95 disabled:opacity-50 ${pushStatus.isEnabled ? "bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200" : "bg-red-600 hover:bg-red-700 text-white shadow-red-500/20"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isRegisteringPush ? "Registering..." : pushStatus.isEnabled ? "Mute Alerts" : "Enable FCM Push" })]
								})
							]
						})]
					}),
					pushFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-xs font-medium text-amber-900 dark:text-amber-200 flex items-center justify-between animate-in fade-in",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pushFeedback }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setPushFeedback(null),
							className: "text-amber-600 hover:text-amber-800 text-xs font-bold px-1",
							children: "✕"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[var(--text-muted)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-slate-700 dark:text-slate-300",
								children: "Subscribed Topics:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-300 font-bold text-[10px]",
								children: "🚨 Urgent Announcements"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-bold text-[10px]",
								children: "🕉️ Festival Programs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold text-[10px]",
								children: "🏛️ Community Safety"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-card)] shadow-2xs space-y-5 transition-colors duration-250",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 border-b border-[var(--border-default)] pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-bold text-[var(--text-primary)]",
						children: "Edit Mandali Profile & Service Info"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-[var(--text-muted)]",
						children: "Update your personal details, areas of service, and residence as your wish"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-extrabold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-800",
						children: "Editable Anytime"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSave,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-[var(--text-secondary)] mb-1",
							children: "Full Name *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: fullName,
							onChange: (e) => setFullName(e.target.value),
							placeholder: "e.g. Ramesh Gowda",
							className: "w-full text-xs p-2.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-input)] text-[var(--text-primary)] focus:ring-2 focus:ring-red-500 focus:border-red-500"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-[var(--text-secondary)] mb-1",
							children: "Mobile Number (Fixed Verified Identity)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							disabled: true,
							value: `+91 ${currentUser?.mobileNumber}`,
							className: "w-full text-xs p-2.5 rounded-xl border border-[var(--border-default)] bg-slate-100 dark:bg-slate-800/80 font-mono text-slate-500 dark:text-slate-400 cursor-not-allowed"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-[var(--text-secondary)] mb-1",
							children: "Village Area / Residence (H. Hosahalli)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-slate-400 absolute left-3 top-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: villageAddress,
								onChange: (e) => setVillageAddress(e.target.value),
								placeholder: "e.g. Near Temple Square, H. Hosahalli",
								className: "w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-input)] text-[var(--text-primary)] focus:ring-2 focus:ring-red-500 focus:border-red-500"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-[var(--text-secondary)] mb-1",
							children: "About Me / Devotional Service Note"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 2,
							value: bio,
							onChange: (e) => setBio(e.target.value),
							placeholder: "Share how you participate in Mandali festivals or village service...",
							className: "w-full text-xs p-2.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-input)] text-[var(--text-primary)] focus:ring-2 focus:ring-red-500 focus:border-red-500"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-[var(--text-secondary)] mb-1.5",
							children: "Areas of Mandali Service (Select your preferences)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: AVAILABLE_AREAS.map((area) => {
								const isSelected = selectedAreas.includes(area);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => toggleArea(area),
									className: `text-[11px] font-semibold px-2.5 py-1.5 rounded-xl border transition flex items-center gap-1.5 cursor-pointer ${isSelected ? "bg-red-600 text-white border-red-600 shadow-2xs font-bold" : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
									children: [isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3 h-3 text-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: area })]
								}, area);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageGalleryPicker, {
							value: avatarUrl,
							onChange: setAvatarUrl,
							label: "Profile Photo / Avatar",
							helperText: "Add directly from your device photo gallery or take a new picture",
							shape: "circle",
							presets: DEVOTIONAL_AVATARS
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 bg-slate-50 dark:bg-slate-800/60 border border-[var(--border-default)] rounded-2xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-2.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: isPhonePublic,
									onChange: (e) => setIsPhonePublic(e.target.checked),
									className: "mt-0.5 w-4 h-4 text-red-600 rounded border-slate-300 dark:border-slate-600"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-[var(--text-secondary)] leading-snug",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold block text-[var(--text-primary)]",
										children: "Public Mobile Visibility"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-[var(--text-muted)]",
										children: "Allow other mandali members to see your phone number in the directory for festival duties."
									})]
								})]
							})
						}),
						savedSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-bold p-2.5 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl border border-emerald-200 dark:border-emerald-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mandali profile changes saved successfully!" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-3 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: isSaving,
								className: "flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-xs transition active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSaving ? "Saving Changes..." : "Save Mandali Profile" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: logout,
								className: "px-4 py-2.5 rounded-xl border border-[var(--border-default)] text-slate-600 dark:text-slate-300 hover:text-red-700 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-bold transition flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Logout" })]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 bg-[var(--bg-surface)] rounded-3xl border border-red-200/80 dark:border-red-900/50 shadow-2xs space-y-3 transition-colors duration-250",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-4 h-4 text-red-600 dark:text-red-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs font-bold text-[var(--text-primary)] uppercase tracking-wider",
							children: "Mandali Membership Freedom"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[var(--text-muted)] leading-relaxed",
						children: "In Ganesh Mitra Mandali, membership is voluntary. You can exit from the mandali anytime as your wish, and re-join whenever you would like to participate again in village festivals."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-1 flex flex-wrap gap-2",
						children: isMember ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowExitModal(true),
							className: "px-4 py-2 rounded-xl bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-800 font-extrabold text-xs transition active:scale-95 flex items-center gap-2 shadow-2xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "w-4 h-4 text-red-600 dark:text-red-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Exit from Mandali" })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleRejoin,
							disabled: isRejoining,
							className: "px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs transition active:scale-95 flex items-center gap-2 shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rejoin Mandali as Active Member" })]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/90 dark:border-amber-900/40 rounded-2xl space-y-2 transition-colors duration-250",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 text-xs font-bold text-amber-950 dark:text-amber-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5 text-amber-700 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Quick Persona Switcher (Development & Evaluation)" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-slate-600 dark:text-slate-400",
						children: "Switch roles instantly to inspect application permissions as Public Visitor, Approved Member, or Committee Administrator:"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2 pt-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => switchRoleForTesting("public"),
								className: `py-1.5 text-xs font-semibold rounded-lg border text-center transition ${currentUser?.role === "public" ? "bg-slate-800 text-white border-slate-800" : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
								children: "Public User"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => switchRoleForTesting("member"),
								className: `py-1.5 text-xs font-semibold rounded-lg border text-center transition ${currentUser?.role === "member" ? "bg-emerald-700 text-white border-emerald-700" : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
								children: "Member"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => switchRoleForTesting("admin"),
								className: `py-1.5 text-xs font-semibold rounded-lg border text-center transition ${currentUser?.role === "admin" ? "bg-amber-600 text-white border-amber-600" : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
								children: "Admin"
							})
						]
					})
				]
			}),
			showQRModal && memberProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemberQRModal, {
				member: memberProfile,
				onClose: () => setShowQRModal(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExitMandaliModal, {
				isOpen: showExitModal,
				onClose: () => setShowExitModal(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgentAlertOverlay, {
				alert: testOverlayAlert,
				onDismiss: () => setTestOverlayAlert(null),
				onNavigate: (v) => {
					if (onNavigate) onNavigate(v);
					setTestOverlayAlert(null);
				},
				onCallPhone: (phone) => {
					window.location.href = `tel:${phone}`;
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeSelectorModal, {
				isOpen: showThemeModal,
				onClose: () => setShowThemeModal(false)
			})
		]
	});
};
//#endregion
//#region src/views/NotificationsView.tsx
var NotificationsView = ({ notifications = [], reminders = [], polls = [], announcements = [], onNavigate }) => {
	const { currentUser } = useAuth();
	const { tr } = useLanguage();
	const [activeFilter, setActiveFilter] = (0, import_react.useState)("all");
	const [isScanning, setIsScanning] = (0, import_react.useState)(false);
	const [scanMessage, setScanMessage] = (0, import_react.useState)(null);
	const [browserPermission, setBrowserPermission] = (0, import_react.useState)("default");
	const [upcomingItems, setUpcomingItems] = (0, import_react.useState)([]);
	const [localReminders, setLocalReminders] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("gmm_local_reminders");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});
	const [deletedReminderIds, setDeletedReminderIds] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("gmm_deleted_reminders");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});
	const [deletedNotificationIds, setDeletedNotificationIds] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("gmm_deleted_notifications");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});
	const [readNotificationIds, setReadNotificationIds] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("gmm_read_notifications");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});
	const [showReminderModal, setShowReminderModal] = (0, import_react.useState)(false);
	const [remTitle, setRemTitle] = (0, import_react.useState)("");
	const [remMessage, setRemMessage] = (0, import_react.useState)("");
	const [remCategory, setRemCategory] = (0, import_react.useState)("Cultural");
	const [remDateTime, setRemDateTime] = (0, import_react.useState)(() => {
		const d = new Date(Date.now() + 18e5);
		return (/* @__PURE__ */ new Date(d.getTime() - d.getTimezoneOffset() * 6e4)).toISOString().slice(0, 16);
	});
	const [isSavingReminder, setIsSavingReminder] = (0, import_react.useState)(false);
	const saveLocalReminders = (updater) => {
		setLocalReminders((prev) => {
			const next = updater(prev);
			try {
				localStorage.setItem("gmm_local_reminders", JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const markReminderDeleted = (ids) => {
		setDeletedReminderIds((prev) => {
			const next = Array.from(/* @__PURE__ */ new Set([...prev, ...ids]));
			try {
				localStorage.setItem("gmm_deleted_reminders", JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const markNotifDeleted = (ids) => {
		setDeletedNotificationIds((prev) => {
			const next = Array.from(/* @__PURE__ */ new Set([...prev, ...ids]));
			try {
				localStorage.setItem("gmm_deleted_notifications", JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const markNotifReadLocal = (ids) => {
		setReadNotificationIds((prev) => {
			const next = Array.from(/* @__PURE__ */ new Set([...prev, ...ids]));
			try {
				localStorage.setItem("gmm_read_notifications", JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const visibleReminders = (0, import_react.useMemo)(() => {
		const deletedSet = new Set(deletedReminderIds);
		const map = /* @__PURE__ */ new Map();
		reminders.forEach((r) => {
			if (!deletedSet.has(r.id)) map.set(r.id, r);
		});
		localReminders.forEach((lr) => {
			if (!deletedSet.has(lr.id)) map.set(lr.id, lr);
		});
		return Array.from(map.values()).sort((a, b) => new Date(a.remindAt).getTime() - new Date(b.remindAt).getTime());
	}, [
		reminders,
		localReminders,
		deletedReminderIds
	]);
	const visibleNotifications = (0, import_react.useMemo)(() => {
		const deletedSet = new Set(deletedNotificationIds);
		const readSet = new Set(readNotificationIds);
		return notifications.filter((n) => !deletedSet.has(n.id)).map((n) => readSet.has(n.id) ? {
			...n,
			isRead: true
		} : n);
	}, [
		notifications,
		deletedNotificationIds,
		readNotificationIds
	]);
	(0, import_react.useEffect)(() => {
		if (typeof window !== "undefined" && "Notification" in window) setBrowserPermission(Notification.permission);
	}, []);
	(0, import_react.useEffect)(() => {
		const items = getUpcoming24hItems(polls, announcements);
		setUpcomingItems(items);
	}, [polls, announcements]);
	const handleMarkAllRead = async () => {
		const unreadIds = visibleNotifications.filter((n) => !n.isRead).map((n) => n.id);
		if (unreadIds.length === 0) return;
		markNotifReadLocal(unreadIds);
		for (const id of unreadIds) markNotificationAsRead(id);
	};
	const handleDeleteNotification = async (id, e) => {
		if (e) e.stopPropagation();
		markNotifDeleted([id]);
		deleteNotification(id);
	};
	const handleClearAllNotifications = async () => {
		const idsToClear = activeFilter === "all" ? visibleNotifications.map((n) => n.id) : filteredNotifications.map((n) => n.id);
		if (idsToClear.length === 0) return;
		markNotifDeleted(idsToClear);
		setScanMessage(tr("Cleared notifications!", "ಎಲ್ಲಾ ನೋಟಿಫಿಕೇಶನ್‌ಗಳನ್ನು ಅಳಿಸಲಾಗಿದೆ!"));
		setTimeout(() => setScanMessage(null), 3500);
		clearAllNotifications(idsToClear);
	};
	const handleDeleteReminder = async (id) => {
		markReminderDeleted([id]);
		saveLocalReminders((prev) => prev.filter((r) => r.id !== id));
		deleteReminder(id);
	};
	const handleClearAllReminders = async () => {
		const ids = visibleReminders.map((r) => r.id);
		if (ids.length === 0) return;
		markReminderDeleted(ids);
		saveLocalReminders(() => []);
		setScanMessage(tr("Cleared all scheduled reminders!", "ಎಲ್ಲಾ ಜ್ಞಾಪನೆಗಳನ್ನು ಅಳಿಸಲಾಗಿದೆ!"));
		setTimeout(() => setScanMessage(null), 3500);
		clearAllReminders(ids);
	};
	const handleRunScan = async () => {
		setIsScanning(true);
		setScanMessage(null);
		try {
			const result = await checkAndSendAutomatedReminders(polls, announcements);
			const items = getUpcoming24hItems(polls, announcements);
			setUpcomingItems(items);
			if (result.sentCount > 0) setScanMessage(`Dispatched ${result.sentCount} automated 24-hour reminder(s) to members!`);
			else if (items.length > 0) setScanMessage(`Automated check complete: All ${items.length} upcoming 24h deadline(s) have active reminders.`);
			else setScanMessage("Automated check complete: All scheduled reminders and device alerts are active.");
		} catch (err) {
			setScanMessage(err.message || "Scan completed.");
		} finally {
			setIsScanning(false);
			setTimeout(() => setScanMessage(null), 5e3);
		}
	};
	const handleRequestPermission = async () => {
		const perm = await requestBrowserNotificationPermission();
		setBrowserPermission(perm);
		if (perm === "granted") dispatchDevicePopup({
			id: `perm_${Date.now()}`,
			category: "reminder",
			badge: "Device Notification Panel Active",
			title: "🔔 Device Notifications Enabled!",
			body: "Alerts for announcements, new members, polls, cultural activities, messages & reminders will now appear in your device notification panel.",
			targetView: "notifications",
			timestamp: (/* @__PURE__ */ new Date()).toISOString()
		});
	};
	const handleSetQuickPreset = (minutesFromNow) => {
		const target = new Date(Date.now() + minutesFromNow * 60 * 1e3);
		const localIso = (/* @__PURE__ */ new Date(target.getTime() - target.getTimezoneOffset() * 6e4)).toISOString().slice(0, 16);
		setRemDateTime(localIso);
	};
	const handleCreateReminderSubmit = async (e) => {
		if (e) e.preventDefault();
		if (isSavingReminder) return;
		const finalTitle = remTitle.trim() || `${remCategory} Reminder`;
		const finalMessage = remMessage.trim() || `${remCategory} reminder for Ganesh Mitra Mandali (H. Hosahalli)`;
		const isoRemindAt = remDateTime ? new Date(remDateTime).toISOString() : new Date(Date.now() + 3e5).toISOString();
		const actorUid = currentUser?.uid || "member";
		const actorName = currentUser?.fullName || "Mandali Member";
		setIsSavingReminder(true);
		const tempId = `rem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
		const newReminderPayload = {
			title: finalTitle,
			message: finalMessage,
			remindAt: isoRemindAt,
			category: remCategory,
			createdBy: actorUid,
			creatorName: actorName
		};
		const optimisticReminder = {
			id: tempId,
			...newReminderPayload,
			isTriggered: false,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		saveLocalReminders((prev) => [optimisticReminder, ...prev]);
		setRemTitle("");
		setRemMessage("");
		setShowReminderModal(false);
		setIsSavingReminder(false);
		setScanMessage(tr("Reminder scheduled! Notification will appear in the device notification panel at the scheduled time.", "ಜ್ಞಾಪನೆಯನ್ನು ನಿಗದಿಪಡಿಸಲಾಗಿದೆ! ನಿಗದಿತ ಸಮಯಕ್ಕೆ ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಪ್ಯಾನೆಲ್‌ನಲ್ಲಿ ಅಲರ್ಟ್ ಬರುತ್ತದೆ."));
		setTimeout(() => setScanMessage(null), 5e3);
		createReminder(newReminderPayload, actorUid, actorName).then((firestoreId) => {
			if (firestoreId && firestoreId !== tempId) saveLocalReminders((prev) => prev.map((r) => r.id === tempId ? {
				...r,
				id: firestoreId
			} : r));
		}).catch(() => {});
	};
	const handleTriggerInstantTestPopup = async () => {
		if (typeof window !== "undefined" && "Notification" in window && Notification.permission !== "granted") {
			const perm = await requestBrowserNotificationPermission();
			setBrowserPermission(perm);
		}
		dispatchDevicePopup({
			id: `test_panel_${Date.now()}`,
			category: "reminder",
			badge: "Device Panel Alert",
			title: tr("🔔 Ganesh Mitra Mandali Reminder", "🔔 ಗಣೇಶ ಮಿತ್ರ ಮಂಡಳಿ ಜ್ಞಾಪನೆ"),
			body: tr("Notifications are delivered directly to your device notification panel for Announcements, New Members, Polls, Cultural Activities, Messages & Reminders!", "ಪ್ರಕಟಣೆಗಳು, ಹೊಸ ಸದಸ್ಯರು, ಮತದಾನ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ಚಾಟ್ ಮತ್ತು ಜ್ಞಾಪನೆಗಳು ನಿಮ್ಮ ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಪ್ಯಾನೆಲ್‌ನಲ್ಲಿ ಬರುತ್ತವೆ!"),
			targetView: "cultural",
			timestamp: (/* @__PURE__ */ new Date()).toISOString()
		});
		setScanMessage(tr("Test notification sent to your device notification panel!", "ಪರೀಕ್ಷಾ ನೋಟಿಫಿಕೇಶನ್ ನಿಮ್ಮ ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಪ್ಯಾನೆಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ!"));
		setTimeout(() => setScanMessage(null), 4e3);
	};
	const filteredNotifications = (0, import_react.useMemo)(() => {
		if (activeFilter === "all") return visibleNotifications;
		return visibleNotifications.filter((n) => n.type === activeFilter);
	}, [visibleNotifications, activeFilter]);
	const reminderCount = visibleNotifications.filter((n) => n.type === "reminder").length;
	const culturalCount = visibleNotifications.filter((n) => n.type === "cultural").length;
	const pollCount = visibleNotifications.filter((n) => n.type === "poll").length;
	const announcementCount = visibleNotifications.filter((n) => n.type === "announcement").length;
	const membershipCount = visibleNotifications.filter((n) => n.type === "membership").length;
	const emergencyCount = visibleNotifications.filter((n) => n.type === "emergency").length;
	const getIcon = (type) => {
		switch (type) {
			case "reminder": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-5 h-5 text-amber-600 animate-bounce" });
			case "cultural": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-5 h-5 text-amber-600" });
			case "emergency": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-5 h-5 text-red-600 animate-pulse" });
			case "announcement": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "w-5 h-5 text-blue-600" });
			case "poll": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vote, { className: "w-5 h-5 text-purple-600" });
			case "membership": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-5 h-5 text-emerald-600" });
			case "message": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-5 h-5 text-teal-600" });
			case "issue": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-5 h-5 text-orange-600" });
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-5 h-5 text-amber-600" });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 max-w-3xl mx-auto pb-16 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl sm:text-2xl font-black text-[var(--text-primary)] tracking-tight",
						children: tr("Notifications & Reminders", "ನೋಟಿಫಿಕೇಶನ್ ಮತ್ತು ಜ್ಞಾಪನೆಗಳು")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3 h-3 text-emerald-600 animate-pulse" }), tr("Device Panel Alerts Active", "ಡಿವೈಸ್ ನೋಟಿಫಿಕೇಶನ್ ಸಕ್ರಿಯ")]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-[var(--text-muted)] mt-0.5",
					children: tr("Device notification panel alerts for announcements, new members, polls, cultural activities, chat messages & scheduled reminders.", "ಪ್ರಕಟಣೆಗಳು, ಹೊಸ ಸದಸ್ಯರು, ಮತದಾನ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ಚಾಟ್ ಸಂದೇಶಗಳು ಮತ್ತು ಜ್ಞಾಪನೆಗಳ ನೇರ ಅಲರ್ಟ್ ಕೇಂದ್ರ.")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 flex-wrap self-start sm:self-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowReminderModal(true),
							className: "flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold shadow-xs transition cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("+ Add Reminder", "+ ಜ್ಞಾಪನೆ ಸೇರಿಸಿ") })]
						}),
						visibleNotifications.some((n) => !n.isRead) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleMarkAllRead,
							className: "flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-300 text-xs font-bold transition cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Mark all read", "ಎಲ್ಲಾ ಓದಲಾಗಿದೆ") })]
						}),
						visibleNotifications.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleClearAllNotifications,
							className: "flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white border border-red-500/30 text-xs font-extrabold transition cursor-pointer",
							title: tr("Clear All Notifications", "ಎಲ್ಲಾ ನೋಟಿಫಿಕೇಶನ್ ಅಳಿಸಿ"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Clear Notifications", "ನೋಟಿಫಿಕೇಶನ್ ಅಳಿಸಿ") })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-red-500/10 border border-amber-300/80 shadow-xs space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-xs shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-6 h-6 stroke-[2.3]" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-bold text-[var(--text-primary)]",
									children: tr("Scheduled Reminders & Device Alert Hub", "ನಿಗದಿತ ಜ್ಞಾಪನೆಗಳು ಮತ್ತು ಅಲರ್ಟ್ ಕೇಂದ್ರ")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 text-[10px] font-extrabold uppercase rounded bg-emerald-100 text-emerald-800",
									children: tr("Real-Time", "ನೇರ ಅಲರ್ಟ್")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)] mt-0.5",
								children: tr("Set custom reminders for Pooja, Cultural Activities, Meetings, or Polls. Alerts appear in your device notification panel.", "ಪೂಜೆ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ಸಭೆ ಅಥವಾ ಮತದಾನಕ್ಕಾಗಿ ಜ್ಞಾಪನೆಗಳನ್ನು ಸೇರಿಸಿ.")
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowReminderModal(true),
							className: "px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold flex items-center gap-1.5 shrink-0 self-start sm:self-auto shadow-xs cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Schedule Reminder", "ಹೊಸ ಜ್ಞಾಪನೆ ಸೇರಿಸಿ") })]
						})]
					}),
					scanMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: scanMessage })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 pt-2 border-t border-amber-200/60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 text-xs font-bold text-[var(--text-primary)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3.5 h-3.5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									tr("Custom Scheduled Reminders", "ನಿಗದಿತ ಜ್ಞಾಪನೆಗಳ ಪಟ್ಟಿ"),
									" (",
									visibleReminders.length,
									")"
								] })]
							}), visibleReminders.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleClearAllReminders,
								className: "px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Clear All Reminders", "ಎಲ್ಲಾ ಜ್ಞಾಪನೆ ಅಳಿಸಿ") })]
							})]
						}), visibleReminders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3.5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] text-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-[var(--text-secondary)] font-medium",
								children: tr("No custom reminders scheduled yet. Click \"+ Add Reminder\" to set a reminder for any cultural program or pooja!", "ಇನ್ನೂ ಯಾವುದೇ ಜ್ಞಾಪನೆಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ. ಹೊಸ ಜ್ಞಾಪನೆ ಸೇರಿಸಲು \"+ ಜ್ಞಾಪನೆ ಸೇರಿಸಿ\" ಬಟನ್ ಒತ್ತಿ!")
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: visibleReminders.map((rem) => {
								const isPast = new Date(rem.remindAt).getTime() <= Date.now();
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-[var(--bg-surface)] rounded-2xl border border-amber-200 dark:border-amber-800/60 shadow-2xs flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 space-y-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 flex-wrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-100 text-amber-900",
													children: rem.category
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[10px] font-bold ${rem.isTriggered || isPast ? "text-emerald-600" : "text-red-600"}`,
													children: rem.isTriggered || isPast ? tr("✓ Alert Dispatched", "✓ ಅಲರ್ಟ್ ಕಳುಹಿಸಲಾಗಿದೆ") : `⏰ ${new Date(rem.remindAt).toLocaleString([], {
														month: "short",
														day: "numeric",
														hour: "2-digit",
														minute: "2-digit"
													})}`
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-xs font-extrabold text-[var(--text-primary)] truncate",
												children: rem.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] text-[var(--text-secondary)] line-clamp-1",
												children: rem.message
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => dispatchDevicePopup({
												id: `rem_manual_${rem.id}_${Date.now()}`,
												category: "reminder",
												badge: `${rem.category} Reminder`,
												title: `🔔 ${rem.title}`,
												body: rem.message,
												targetView: rem.category === "Cultural" ? "cultural" : "notifications",
												timestamp: (/* @__PURE__ */ new Date()).toISOString()
											}),
											className: "px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-[11px] font-bold transition cursor-pointer",
											title: "Send to device notification panel now",
											children: tr("Notify", "ನೋಟಿಫೈ")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleDeleteReminder(rem.id),
											className: "px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer",
											title: "Delete reminder",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Delete", "ಅಳಿಸಿ") })]
										})]
									})]
								}, rem.id);
							})
						})]
					}),
					upcomingItems.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 pt-2 border-t border-amber-200/60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between text-xs font-bold text-[var(--text-primary)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Upcoming 24-Hour Deadlines (",
									upcomingItems.length,
									")"
								] })]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: upcomingItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-[var(--bg-surface)] rounded-2xl border border-amber-200 shadow-2xs flex items-center justify-between gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-xs font-bold text-[var(--text-primary)] truncate",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[var(--text-muted)]",
										children: [
											"In ",
											item.hoursRemaining,
											"h ",
											item.minutesRemaining,
											"m"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => onNavigate(item.type === "poll" ? "discussions" : "announcements"),
									className: "px-2.5 py-1 text-xs font-bold rounded-xl bg-amber-100 text-amber-950",
									children: tr("View", "ನೋಡಿ")
								})]
							}, `${item.type}_${item.id}`))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-amber-200/60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleTriggerInstantTestPopup,
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition shadow-2xs active:scale-95 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Test Device Notification", "ಡಿವೈಸ್ ನೋಟಿಫಿಕೇಶನ್ ಪರೀಕ್ಷಿಸಿ") })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleRunScan,
								disabled: isScanning,
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] hover:bg-amber-50 text-[var(--text-primary)] border border-[var(--border-default)] text-xs font-bold transition shadow-2xs active:scale-95 disabled:opacity-50 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-3.5 h-3.5 ${isScanning ? "animate-spin text-amber-600" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isScanning ? "Scanning..." : tr("Check Reminders", "ಜ್ಞಾಪನೆ ಪರಿಶೀಲಿಸಿ") })]
							})]
						}), browserPermission !== "granted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleRequestPermission,
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition shadow-xs active:scale-95 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Enable Device Notifications", "ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಆನ್ ಮಾಡಿ") })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Device Notifications Enabled", "ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಸಕ್ರಿಯ") })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1 border-b border-[var(--border-default)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 chat-scroll",
					children: [
						{
							id: "all",
							label: `${tr("All", "ಎಲ್ಲಾ")} (${visibleNotifications.length})`
						},
						{
							id: "reminder",
							label: `⏰ ${tr("Reminders", "ಜ್ಞಾಪನೆಗಳು")} (${reminderCount})`
						},
						{
							id: "cultural",
							label: `🎭 ${tr("Culturals", "ಸಾಂಸ್ಕೃತಿಕ")} (${culturalCount})`
						},
						{
							id: "announcement",
							label: `📢 ${tr("Notices", "ಪ್ರಕಟಣೆಗಳು")} (${announcementCount})`
						},
						{
							id: "poll",
							label: `📊 ${tr("Polls", "ಮತದಾನ")} (${pollCount})`
						},
						{
							id: "membership",
							label: `🎉 ${tr("Members", "ಸದಸ್ಯರು")} (${membershipCount})`
						},
						{
							id: "emergency",
							label: `🚨 ${tr("Emergency", "ತುರ್ತು")} (${emergencyCount})`
						}
					].map((tab) => {
						const isActive = activeFilter === tab.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setActiveFilter(tab.id),
							className: `px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${isActive ? "bg-red-700 text-white shadow-xs" : "bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-default)]"}`,
							children: tab.label
						}, tab.id);
					})
				}), filteredNotifications.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleClearAllNotifications,
					className: "px-3 py-1.5 rounded-xl bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white border border-red-500/30 text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 self-end sm:self-auto transition cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Clear All", "ಎಲ್ಲಾ ಅಳಿಸಿ") })]
				})]
			}),
			filteredNotifications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: Bell,
				title: tr("No notifications in this category yet.", "ಈ ವಿಭಾಗದಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ನೋಟಿಫಿಕೇಶನ್ ಇಲ್ಲ."),
				description: tr("New announcements, member joins, polls, cultural activities, chat messages, and scheduled reminders will appear here and in your device notification panel.", "ಹೊಸ ಪ್ರಕಟಣೆಗಳು, ಸದಸ್ಯರು, ಮತದಾನ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಜ್ಞಾಪನೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ."),
				className: "my-8"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: filteredNotifications.map((n) => {
					const isReminder = n.type === "reminder";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						onClick: () => {
							if (!n.isRead) {
								markNotifReadLocal([n.id]);
								markNotificationAsRead(n.id);
							}
							if (n.link) onNavigate(n.link);
						},
						className: `p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${isReminder ? n.isRead ? "bg-[var(--bg-surface)] border-amber-200 hover:border-amber-400 shadow-2xs" : "bg-gradient-to-r from-amber-50/90 to-orange-50/70 dark:from-amber-950/40 dark:to-orange-950/30 border-amber-400 shadow-xs" : n.isRead ? "bg-[var(--bg-surface)] border-[var(--border-card)] shadow-2xs" : "bg-amber-50/40 dark:bg-amber-950/20 border-amber-300 shadow-xs"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2.5 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface-muted)] shrink-0 mt-0.5",
							children: getIcon(n.type)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-w-0 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 flex-wrap",
										children: [
											isReminder && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-500 text-white tracking-wider",
												children: tr("Reminder", "ಜ್ಞಾಪನೆ")
											}),
											n.type === "cultural" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-black uppercase px-2 py-0.5 rounded bg-red-600 text-white tracking-wider",
												children: tr("Cultural", "ಸಾಂಸ್ಕೃತಿಕ")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-xs sm:text-sm font-bold text-[var(--text-primary)]",
												children: n.title
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [!n.isRead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2.5 h-2.5 rounded-full bg-red-600 shrink-0 ring-2 ring-white" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: (e) => handleDeleteNotification(n.id, e),
											className: "px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer",
											title: tr("Delete Notification", "ನೋಟಿಫಿಕೇಶನ್ ಅಳಿಸಿ"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Delete", "ಅಳಿಸಿ") })]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)] leading-relaxed",
									children: n.message
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 pt-1 text-[10px] text-[var(--text-muted)] tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3 h-3" }),
											new Date(n.createdAt).toLocaleDateString([], {
												month: "short",
												day: "numeric"
											}),
											" ",
											"at ",
											new Date(n.createdAt).toLocaleTimeString([], {
												hour: "2-digit",
												minute: "2-digit"
											})
										]
									}), n.link && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-red-600 dark:text-red-400 font-bold hover:underline flex items-center gap-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Open", "ತೆರೆಯಿರಿ") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3 h-3" })]
									})]
								})
							]
						})]
					}, n.id);
				})
			}),
			showReminderModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-md w-full p-5 sm:p-6 border border-[var(--border-default)] shadow-2xl space-y-4 my-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-[var(--border-subtle)] pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-2 rounded-xl bg-amber-500 text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold",
								children: tr("Schedule Community Reminder", "ಹೊಸ ಜ್ಞಾಪನೆ ನಿಗದಿಪಡಿಸಿ")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-[var(--text-muted)]",
								children: tr("Sends alert to device notification panel at scheduled time", "ನಿಗದಿತ ಸಮಯಕ್ಕೆ ಮೊಬೈಲ್ ನೋಟಿಫಿಕೇಶನ್ ಪ್ಯಾನೆಲ್‌ಗೆ ಅಲರ್ಟ್ ಕಳುಹಿಸುತ್ತದೆ")
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowReminderModal(false),
							className: "p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleCreateReminderSubmit,
						noValidate: true,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold mb-1",
								children: tr("Reminder Title", "ಜ್ಞಾಪನೆಯ ಶೀರ್ಷಿಕೆ")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: remTitle,
								onChange: (e) => setRemTitle(e.target.value),
								placeholder: tr("e.g., Evening Mahapooja, Cultural Dance Program, Committee Meeting", "ಉದಾ: ಸಂಜೆಯ ಮಹಾಪೂಜೆ, ಸಾಂಸ್ಕೃತಿಕ ನೃತ್ಯ ಕಾರ್ಯಕ್ರಮ..."),
								className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold mb-1",
								children: tr("Category", "ವಿಭಾಗ")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: remCategory,
								onChange: (e) => setRemCategory(e.target.value),
								className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs font-semibold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Cultural",
										children: "🎭 Cultural Activity / ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Pooja",
										children: "🕉️ Pooja & Aarti / ಪೂಜೆ ಮತ್ತು ಆರತಿ"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Meeting",
										children: "👥 Committee Meeting / ಮಂಡಳಿ ಸಭೆ"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Poll",
										children: "📊 Poll & Decision / ಮತದಾನ"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "General",
										children: "🔔 General Reminder / ಸಾಮಾನ್ಯ ಜ್ಞಾಪನೆ"
									})
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold mb-1",
									children: tr("Reminder Date & Time", "ಜ್ಞಾಪನೆಯ ದಿನಾಂಕ ಮತ್ತು ಸಮಯ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "datetime-local",
									value: remDateTime,
									onChange: (e) => setRemDateTime(e.target.value),
									className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 flex-wrap mt-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleSetQuickPreset(.15),
											className: "px-2 py-1 rounded-lg bg-amber-100 text-amber-900 text-[10px] font-bold hover:bg-amber-200 cursor-pointer",
											children: ["⚡ ", tr("In 10 Sec (Test)", "10 ಸೆಕೆಂಡ್‌ನಲ್ಲಿ")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleSetQuickPreset(5),
											className: "px-2 py-1 rounded-lg bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] text-[10px] font-semibold hover:bg-slate-200 cursor-pointer",
											children: "+5 Min"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleSetQuickPreset(30),
											className: "px-2 py-1 rounded-lg bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] text-[10px] font-semibold hover:bg-slate-200 cursor-pointer",
											children: "+30 Min"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleSetQuickPreset(60),
											className: "px-2 py-1 rounded-lg bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] text-[10px] font-semibold hover:bg-slate-200 cursor-pointer",
											children: "+1 Hour"
										})
									]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold mb-1",
								children: tr("Reminder Message / Details", "ಜ್ಞಾಪನೆಯ ಸಂದೇಶ / ವಿವರ")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: remMessage,
								onChange: (e) => setRemMessage(e.target.value),
								rows: 2,
								placeholder: tr("All members and villagers are requested to gather at the Mandapa...", "ಎಲ್ಲಾ ಸದಸ್ಯರು ಮತ್ತು ಗ್ರಾಮಸ್ಥರು ಮಂಟಪದ ಬಳಿ ಸೇರಲು ವಿನಂತಿ..."),
								className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-2 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowReminderModal(false),
									className: "px-4 py-2 rounded-xl border border-[var(--border-default)] text-xs font-semibold cursor-pointer",
									children: tr("Cancel", "ರದ್ದುಮಾಡಿ")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isSavingReminder,
									onClick: () => handleCreateReminderSubmit(),
									className: "px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold shadow-xs cursor-pointer",
									children: isSavingReminder ? tr("Scheduling...", "ಉಳಿಸಲಾಗುತ್ತಿದೆ...") : tr("Set Reminder & Notify", "ಜ್ಞಾಪನೆ ಹೊಂದಿಸಿ")
								})]
							})
						]
					})]
				})
			})
		]
	});
};
//#endregion
//#region src/views/AdminDashboardView.tsx
var AdminDashboardView = ({ settings, members = [], joinRequests = [], issues = [], emergencies = [], polls = [], announcements = [], auditLogs = [], onOpenEmergency, onNavigate }) => {
	const { currentUser, isAdmin } = useAuth();
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [rejectingReq, setRejectingReq] = (0, import_react.useState)(null);
	const [rejectReason, setRejectReason] = (0, import_react.useState)("");
	const [mandaliName, setMandaliName] = (0, import_react.useState)(settings?.mandaliName || "Ganesh Mitra Mandali");
	const [villageName, setVillageName] = (0, import_react.useState)(settings?.villageName || "H. Hosahalli");
	const [contactPhone, setContactPhone] = (0, import_react.useState)(settings?.contactPhone || "+91 98450 12345");
	const [bannerText, setBannerText] = (0, import_react.useState)(settings?.bannerText || "");
	const [logoUrl, setLogoUrl] = (0, import_react.useState)(settings?.logoUrl || "");
	const [savingSettings, setSavingSettings] = (0, import_react.useState)(false);
	const [settingsSavedMsg, setSettingsSavedMsg] = (0, import_react.useState)("");
	if (!currentUser) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-16 text-center space-y-4 max-w-sm mx-auto animate-in fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-8 h-8" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-bold text-slate-900",
				children: "Member Sign In Required"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-500 leading-relaxed",
				children: "Please sign in with your mobile number to access mandali governance, member approvals, and settings."
			})
		]
	});
	const pendingRequests = joinRequests.filter((r) => r.status === "pending");
	const openIssues = issues.filter((i) => i.status !== "resolved");
	const activeEmergencies = emergencies.filter((e) => e.isActive);
	const [adminError, setAdminError] = (0, import_react.useState)(null);
	const [confirmAction, setConfirmAction] = (0, import_react.useState)(null);
	const [showBroadcastModal, setShowBroadcastModal] = (0, import_react.useState)(false);
	const [broadcastTitle, setBroadcastTitle] = (0, import_react.useState)("");
	const [broadcastBody, setBroadcastBody] = (0, import_react.useState)("");
	const [broadcastPriority, setBroadcastPriority] = (0, import_react.useState)("urgent");
	const [isBroadcasting, setIsBroadcasting] = (0, import_react.useState)(false);
	const [broadcastSuccess, setBroadcastSuccess] = (0, import_react.useState)(null);
	const handleSendBroadcast = async (e) => {
		e.preventDefault();
		if (!broadcastTitle.trim() || !broadcastBody.trim()) return;
		setIsBroadcasting(true);
		setAdminError(null);
		try {
			await broadcastUrgentPushNotification({
				title: broadcastTitle.trim(),
				body: broadcastBody.trim(),
				priority: broadcastPriority,
				topic: broadcastPriority === "urgent" ? "urgent" : "all",
				link: "announcements",
				senderId: currentUser?.uid || "admin",
				senderName: currentUser?.fullName || "Mandali Admin"
			});
			await logAdminAction(currentUser?.uid || "admin", currentUser?.fullName || "Admin", "BROADCAST_PUSH_ALERT", "PushBroadcast", `fcm_${Date.now()}`, `Dispatched ${broadcastPriority.toUpperCase()} broadcast: "${broadcastTitle.trim()}"`);
			setBroadcastSuccess("Urgent push alert successfully broadcast to all registered village devices!");
			setBroadcastTitle("");
			setBroadcastBody("");
			setTimeout(() => {
				setBroadcastSuccess(null);
				setShowBroadcastModal(false);
			}, 2500);
		} catch (err) {
			setAdminError(err?.message || "Failed to dispatch broadcast");
			setTimeout(() => setAdminError(null), 4e3);
		} finally {
			setIsBroadcasting(false);
		}
	};
	const handleApprove = async (req) => {
		try {
			setAdminError(null);
			await approveJoinRequest(req, currentUser?.uid || "admin", currentUser?.fullName || "Admin");
		} catch (e) {
			setAdminError(e?.message || "Failed to approve join request");
			setTimeout(() => setAdminError(null), 4e3);
		}
	};
	const handleConfirmReject = async () => {
		if (!rejectingReq) return;
		try {
			setAdminError(null);
			await rejectJoinRequest(rejectingReq.id, rejectingReq.userId, rejectingReq.fullName, rejectReason.trim() || "Application not verified by committee", currentUser?.uid || "admin", currentUser?.fullName || "Admin");
			setRejectingReq(null);
			setRejectReason("");
		} catch (e) {
			setAdminError(e?.message || "Failed to reject join request");
			setTimeout(() => setAdminError(null), 4e3);
		}
	};
	const handleRemoveMember = (m) => {
		setConfirmAction({
			title: "Remove Mandali Member",
			message: `Are you sure you want to remove ${m.fullName} from approved members? They will no longer have member privileges.`,
			confirmLabel: "Remove Member",
			isDestructive: true,
			action: async () => {
				try {
					await removeMember(m.id, m.fullName, currentUser?.uid || "admin", currentUser?.fullName || "Admin");
				} catch (e) {
					setAdminError(e?.message || "Failed to remove member");
					setTimeout(() => setAdminError(null), 4e3);
				}
			}
		});
	};
	const handleRoleChange = (m, newRole) => {
		setConfirmAction({
			title: "Update Member Role",
			message: `Change ${m.fullName}'s role to ${newRole.toUpperCase()}?`,
			confirmLabel: "Change Role",
			isDestructive: false,
			action: async () => {
				try {
					await changeMemberRole(m.id, m.fullName, newRole, currentUser?.uid || "admin", currentUser?.fullName || "Admin");
				} catch (e) {
					setAdminError(e?.message || "Failed to change member role");
					setTimeout(() => setAdminError(null), 4e3);
				}
			}
		});
	};
	const handleSaveSettings = async (e) => {
		e.preventDefault();
		setSavingSettings(true);
		setAdminError(null);
		try {
			await updateAppSettings({
				mandaliName: mandaliName.trim(),
				villageName: villageName.trim(),
				contactPhone: contactPhone.trim(),
				bannerText: bannerText.trim(),
				logoUrl: logoUrl.trim() || void 0
			}, currentUser?.uid || "admin", currentUser?.fullName || "Admin");
			setSettingsSavedMsg("Mandali configuration and logo updated successfully!");
			setTimeout(() => setSettingsSavedMsg(""), 2500);
		} catch (e) {
			setAdminError(e?.message || "Failed to update settings. Please check connection.");
			setTimeout(() => setAdminError(null), 4e3);
		} finally {
			setSavingSettings(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 pb-12 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-red-800 to-amber-900 text-white p-6 rounded-3xl shadow-lg border border-red-700/50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2.5 rounded-2xl bg-white/10 backdrop-blur-md ring-2 ring-amber-400/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-7 h-7 text-amber-300" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl sm:text-2xl font-extrabold tracking-tight",
						children: "Mandali Administration Console"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-amber-200",
						children: "Ganesh Mitra Mandali — Village Governance (H. Hosahalli)"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs px-3 py-1 bg-amber-400 text-amber-950 font-bold rounded-lg shadow-2xs",
						children: ["Member: ", currentUser?.fullName]
					})
				})]
			}),
			adminError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-800 font-semibold flex items-center justify-between gap-3 animate-in fade-in",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: adminError }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setAdminError(null),
					className: "text-red-600 hover:text-red-900 font-bold px-2 py-0.5 rounded",
					children: "✕"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 chat-scroll",
				children: [
					{
						id: "overview",
						label: "Overview",
						icon: FileText
					},
					{
						id: "requests",
						label: `Pending Requests (${pendingRequests.length})`,
						icon: UserCheck
					},
					{
						id: "members",
						label: `Members (${members.length})`,
						icon: Users
					},
					{
						id: "issues",
						label: `Issues (${openIssues.length})`,
						icon: CircleAlert
					},
					{
						id: "emergencies",
						label: `Emergency (${activeEmergencies.length})`,
						icon: ShieldAlert
					},
					{
						id: "settings",
						label: "Branding & Logo",
						icon: Settings
					},
					{
						id: "audit",
						label: "Audit Log",
						icon: Clock
					}
				].map((t) => {
					const Icon = t.icon;
					const isActive = tab === t.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setTab(t.id),
						className: `flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${isActive ? "bg-red-700 text-white shadow-xs font-bold" : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.label })]
					}, t.id);
				})
			}),
			tab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 bg-white rounded-2xl border border-slate-200/90 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-slate-500 font-medium",
									children: "Total Members"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-2xl font-black text-slate-900 mt-1 tabular-nums",
									children: members.length
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 bg-white rounded-2xl border border-slate-200/90 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-amber-700 font-medium",
									children: "Pending Requests"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-2xl font-black text-amber-900 mt-1 tabular-nums",
									children: pendingRequests.length
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 bg-white rounded-2xl border border-slate-200/90 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-orange-700 font-medium",
									children: "Open Issues"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-2xl font-black text-orange-900 mt-1 tabular-nums",
									children: openIssues.length
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 bg-white rounded-2xl border border-slate-200/90 shadow-2xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-red-700 font-medium",
									children: "Active Emergencies"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-2xl font-black text-red-900 mt-1 tabular-nums",
									children: activeEmergencies.length
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-5 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white shadow-md space-y-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-5 h-5 text-white animate-pulse" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-black uppercase tracking-wide",
									children: "Live Village Push Notification Dispatcher"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-white/90",
									children: "Send real-time high-priority announcements & audio chimes to all registered devices in H. Hosahalli"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setShowBroadcastModal(true),
								className: "px-4 py-2 rounded-xl bg-white text-red-700 hover:bg-white/90 text-xs font-black transition flex items-center gap-1.5 shadow-xs shrink-0 self-start sm:self-auto cursor-pointer active:scale-95",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 text-red-600 animate-bounce" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Broadcast Urgent Alert" })]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold text-slate-900",
							children: "Administrator Actions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setShowBroadcastModal(true),
									className: "p-3 rounded-xl border border-red-300 hover:border-red-500 bg-red-50/70 text-left transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-bold text-red-900 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Broadcast Alert" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-red-700 mt-0.5",
										children: "Push instant alert overlay"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setTab("requests"),
									className: "p-3 rounded-xl border border-slate-200 hover:border-amber-400 bg-amber-50/40 text-left transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-amber-900",
										children: "Review Applications"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-slate-500 mt-0.5",
										children: [pendingRequests.length, " requests waiting for approval"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setTab("settings"),
									className: "p-3 rounded-xl border border-slate-200 hover:border-red-400 bg-red-50/40 text-left transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-red-900",
										children: "Upload Mandali Logo"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-slate-500 mt-0.5",
										children: "Configure custom Lord Ganesha image"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setTab("audit"),
									className: "p-3 rounded-xl border border-slate-200 hover:border-blue-400 bg-blue-50/40 text-left transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-bold text-blue-900",
										children: "Audit Trail"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-slate-500 mt-0.5",
										children: "Review administrative decisions"
									})]
								}),
								onNavigate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => onNavigate("drive"),
									className: "p-3 rounded-xl border border-slate-200 hover:border-amber-400 bg-amber-50/40 text-left transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs font-bold text-amber-900 flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Google Drive Hub" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-slate-500 mt-0.5",
										children: "Manage circulars, receipts & photos"
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold text-slate-900",
							children: "Recent Mandali Activities"
						}), auditLogs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-400 italic py-2",
							children: "No administrative actions logged yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: auditLogs.slice(0, 5).map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs py-2 border-b border-slate-100 last:border-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
										className: "text-slate-800",
										children: [log.actionType.replace("_", " "), ":"]
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-600",
										children: log.details
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] text-slate-400 shrink-0 tabular-nums ml-2",
									children: new Date(log.createdAt).toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit"
									})
								})]
							}, log.id))
						})]
					})
				]
			}),
			tab === "requests" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-bold text-slate-900",
						children: [
							"Pending Membership Applications (",
							pendingRequests.length,
							")"
						]
					})
				}), pendingRequests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: UserCheck,
					title: "No pending membership requests.",
					description: "All submitted membership requests have been processed. New applicant requests from H. Hosahalli will appear here for review.",
					className: "my-6"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: pendingRequests.map((req) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3.5",
							children: [req.photoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: req.photoUrl,
								alt: req.fullName,
								referrerPolicy: "no-referrer",
								className: "w-12 h-12 rounded-full object-cover ring-2 ring-amber-300"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-12 h-12 rounded-full bg-red-100 text-red-700 font-bold text-sm flex items-center justify-center",
								children: req.fullName[0]?.toUpperCase()
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 pt-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-slate-700 font-mono font-bold flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3 h-3 text-slate-400" }),
													"+91 ",
													req.mobileNumber
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => openDialer(req.mobileNumber, e),
												className: "px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white transition flex items-center gap-1 shadow-2xs cursor-pointer",
												title: "Open Phone Dialpad",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-2.5 h-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dial" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: (e) => openWhatsApp(req.mobileNumber, `Namaskara ${req.fullName}, regarding your membership application for Shri Ganesh Mitra Mandali...`, e),
												className: "px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-50 hover:bg-emerald-100 active:scale-95 text-emerald-800 border border-emerald-300 transition flex items-center gap-1 shadow-2xs cursor-pointer",
												title: "Open WhatsApp Chat",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-2.5 h-2.5 text-emerald-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
											})
										]
									}),
									req.villageAddress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-slate-400" }), req.villageAddress]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] text-slate-400 block pt-1",
										children: ["Applied: ", new Date(req.createdAt).toLocaleString()]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 self-end sm:self-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setRejectingReq(req),
								className: "px-3.5 py-1.5 rounded-xl border border-slate-300 text-slate-700 hover:text-red-700 hover:bg-red-50 text-xs font-semibold flex items-center gap-1 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reject" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => handleApprove(req),
								className: "px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 transition shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Approve Member" })]
							})]
						})]
					}, req.id))
				})]
			}),
			tab === "members" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-sm font-bold text-slate-900",
					children: [
						"Approved Members Management (",
						members.length,
						")"
					]
				}), members.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: Users,
					title: "No approved members yet.",
					description: "Approve pending join requests to populate the official member roster.",
					className: "my-6"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: members.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center",
								children: m.fullName[0]?.toUpperCase()
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold text-slate-900",
								children: m.fullName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mt-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-slate-600 font-mono font-medium",
									children: ["+91 ", m.mobileNumber]
								}), m.mobileNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: (e) => openDialer(m.mobileNumber, e),
									className: "p-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition cursor-pointer",
									title: `Dial ${m.fullName}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3 h-3" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: (e) => openWhatsApp(m.mobileNumber, `Namaskara ${m.fullName}, regarding Shri Ganesh Mitra Mandali...`, e),
									className: "p-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition cursor-pointer",
									title: `WhatsApp ${m.fullName}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3" })
								})] })]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: m.role,
								onChange: (e) => handleRoleChange(m, e.target.value),
								className: "text-xs p-1.5 rounded-lg border border-slate-300 bg-white font-semibold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "member",
									children: "Role: Member"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "admin",
									children: "Role: Admin"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => handleRemoveMember(m),
								className: "p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition",
								title: "Remove member",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
							})]
						})]
					}, m.id))
				})]
			}),
			tab === "issues" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-sm font-bold text-slate-900",
					children: [
						"Reported Community Problems (",
						issues.length,
						")"
					]
				}), issues.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: CircleAlert,
					title: "No issues reported.",
					description: "All festival arrangements in H. Hosahalli are currently running without reported problems.",
					className: "my-6"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: issues.map((iss) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-red-700",
									children: iss.category
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs uppercase font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded",
									children: iss.status
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold text-slate-900",
								children: iss.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600",
								children: iss.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-400",
								children: [
									"Reported by ",
									iss.reporterName,
									" (",
									iss.reporterPhone,
									") · ",
									new Date(iss.createdAt).toLocaleString()
								]
							})
						]
					}, iss.id))
				})]
			}),
			tab === "emergencies" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-sm font-bold text-slate-900",
						children: [
							"Emergency Incidents Desk (",
							emergencies.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowBroadcastModal(true),
							className: "px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-xs cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dispatch FCM Alert" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: onOpenEmergency,
							className: "px-3 py-1.5 bg-slate-800 text-white rounded-lg text-xs font-bold hover:bg-slate-900",
							children: "Report Emergency"
						})]
					})]
				}), emergencies.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: ShieldAlert,
					title: "No active emergencies.",
					description: "Zero active emergency reports. Any crisis alert triggered by a member will broadcast directly here.",
					className: "my-6"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: emergencies.map((em) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `p-4 rounded-2xl border space-y-2 ${em.isActive ? "bg-red-50 border-red-300 ring-2 ring-red-400/30" : "bg-white border-slate-200"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-black uppercase text-red-700",
									children: [em.category, " INCIDENT"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[10px] font-bold px-2 py-0.5 rounded uppercase ${em.isActive ? "bg-red-600 text-white animate-pulse" : "bg-slate-100 text-slate-600"}`,
									children: em.isActive ? "ACTIVE" : "RESOLVED"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-800 font-medium",
								children: em.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-500",
								children: [
									"Reported by ",
									em.reporterName,
									" (+91 ",
									em.reporterPhone,
									") · ",
									new Date(em.createdAt).toLocaleString()
								]
							}),
							em.isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => resolveEmergency(em.id, "Resolved by administrator on site", currentUser?.uid || "admin", currentUser?.fullName || "Admin"),
								className: "mt-2 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5" }), "Mark Incident Resolved"]
							})
						]
					}, em.id))
				})]
			}),
			tab === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 bg-white rounded-3xl border border-slate-200/90 shadow-2xs space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-bold text-slate-900",
					children: "Mandali Branding & Custom Logo Configuration"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: "Configure mandali name, village info, contact phone, and custom Lord Ganesha emblem image"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveSettings,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GaneshLogo, {
								size: "lg",
								customUrl: logoUrl
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-slate-800 block",
									children: "Active Lord Ganesha Emblem"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-slate-500 block leading-tight",
									children: "This logo is displayed on the splash screen, app header, and mandali cards."
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageGalleryPicker, {
							value: logoUrl,
							onChange: setLogoUrl,
							label: "Lord Ganesha Mandali Emblem / Logo",
							helperText: "Upload emblem directly from your device photo gallery (or leave empty for default sacred vector mark)",
							shape: "square"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-700 mb-1",
								children: "Mandali Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: mandaliName,
								onChange: (e) => setMandaliName(e.target.value),
								className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-700 mb-1",
								children: "Village Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: villageName,
								onChange: (e) => setVillageName(e.target.value),
								className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: "Committee Contact Phone"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "tel",
							value: contactPhone,
							onChange: (e) => setContactPhone(e.target.value),
							className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 font-mono"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-slate-700 mb-1",
							children: "Welcome Banner Description"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 2,
							value: bannerText,
							onChange: (e) => setBannerText(e.target.value),
							className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500"
						})] }),
						settingsSavedMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-emerald-600",
							children: settingsSavedMsg
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: savingSettings,
							className: "py-2.5 px-6 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs disabled:opacity-50",
							children: savingSettings ? "Saving..." : "Update Mandali Branding"
						})
					]
				})]
			}),
			tab === "audit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 bg-white rounded-3xl border border-slate-200/90 shadow-2xs space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-bold text-slate-900",
					children: "Administrative Audit Log"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: "Secure record of approvals, role adjustments, emergency resolutions, and moderations"
				})] }), auditLogs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400 italic py-4",
					children: "No audit events recorded yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-slate-100",
					children: auditLogs.map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-3 flex items-start justify-between gap-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-red-700 uppercase tracking-wide text-[11px]",
									children: log.actionType.replace("_", " ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-800",
									children: log.details
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-400",
									children: ["By ", log.adminName]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] text-slate-400 shrink-0 tabular-nums",
							children: new Date(log.createdAt).toLocaleString()
						})]
					}, log.id))
				})]
			}),
			rejectingReq && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-2xl bg-white shadow-2xl p-5 border border-slate-200 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-sm font-bold text-slate-900",
							children: ["Reject Membership: ", rejectingReq.fullName]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Please enter the reason for rejection (this will be communicated to the applicant):"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: rejectReason,
							onChange: (e) => setRejectReason(e.target.value),
							placeholder: "e.g. Phone number could not be verified by committee...",
							className: "w-full text-xs p-2 rounded-xl border border-slate-300"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setRejectingReq(null),
								className: "w-1/2 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: handleConfirmReject,
								className: "w-1/2 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700",
								children: "Confirm Rejection"
							})]
						})
					]
				})
			}),
			showBroadcastModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-3xl bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl p-6 border-2 border-red-500/80 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-5 h-5 animate-pulse" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-black text-red-950 dark:text-red-100",
									children: "Broadcast Urgent Alert (FCM)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-500",
									children: "Pushes high-priority overlay & audio beacon to all village devices"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowBroadcastModal(false),
								className: "text-slate-400 hover:text-slate-600 p-1 rounded-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						broadcastSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 text-xs font-bold border border-emerald-300 dark:border-emerald-800 flex items-center gap-2 animate-in fade-in",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: broadcastSuccess })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSendBroadcast,
							className: "space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1",
									children: ["Alert Title ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: broadcastTitle,
									onChange: (e) => setBroadcastTitle(e.target.value),
									placeholder: "e.g. URGENT: Electrical Pandhal Inspection / Water Safety",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-[var(--bg-canvas)] focus:ring-2 focus:ring-red-500 font-semibold"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1",
									children: "Priority Level"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setBroadcastPriority("urgent"),
										className: `py-2 px-3 rounded-xl text-xs font-black border transition flex items-center justify-center gap-1.5 ${broadcastPriority === "urgent" ? "bg-red-600 text-white border-red-700 shadow-xs" : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🚨 Urgent (Red Siren)" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setBroadcastPriority("high"),
										className: `py-2 px-3 rounded-xl text-xs font-black border transition flex items-center justify-center gap-1.5 ${broadcastPriority === "high" ? "bg-amber-600 text-white border-amber-700 shadow-xs" : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "⚡ High Priority" })]
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1",
									children: ["Alert Message & Emergency Instructions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-red-600",
										children: "*"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 4,
									required: true,
									value: broadcastBody,
									onChange: (e) => setBroadcastBody(e.target.value),
									placeholder: "Provide urgent instructions for village residents and volunteers...",
									className: "w-full text-xs p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-[var(--bg-canvas)] focus:ring-2 focus:ring-red-500 font-medium"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-[11px] text-amber-900 dark:text-amber-200 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "w-4 h-4 text-amber-600 shrink-0 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Dispatched by ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: currentUser?.fullName || "Mandali Admin" }),
										" to all active web & PWA devices in H. Hosahalli."
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2.5 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowBroadcastModal(false),
										className: "w-1/2 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: isBroadcasting,
										className: "w-1/2 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-white font-black text-xs shadow-md shadow-red-600/30 flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBroadcasting ? "Broadcasting..." : "Send Broadcast" })]
									})]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmModal, {
				isOpen: !!confirmAction,
				title: confirmAction?.title || "Confirm Action",
				message: confirmAction?.message || "",
				confirmLabel: confirmAction?.confirmLabel || "Confirm",
				isDestructive: confirmAction?.isDestructive ?? false,
				onConfirm: () => {
					if (confirmAction?.action) confirmAction.action();
				},
				onCancel: () => setConfirmAction(null)
			})
		]
	});
};
//#endregion
//#region src/services/googleDriveService.ts
var GOOGLE_DRIVE_SCOPES = [
	"https://www.googleapis.com/auth/drive",
	"https://www.googleapis.com/auth/drive.file",
	"https://www.googleapis.com/auth/drive.metadata.readonly",
	"https://www.googleapis.com/auth/drive.readonly"
];
var cachedDriveAccessToken = null;
var isSigningIn = false;
/**
* Configure Google Auth Provider with Google Drive scopes
*/
function getDriveAuthProvider() {
	const provider = new GoogleAuthProvider();
	for (const scope of GOOGLE_DRIVE_SCOPES) provider.addScope(scope);
	provider.setCustomParameters({ prompt: "consent" });
	return provider;
}
/**
* Initializes Google Drive Auth state listener with in-memory token lifecycle
*/
function initDriveAuth(onAuthChange) {
	return onAuthStateChanged(auth, (user) => {
		if (user && cachedDriveAccessToken) onAuthChange(user, cachedDriveAccessToken);
		else if (!isSigningIn) {
			cachedDriveAccessToken = null;
			onAuthChange(user, null);
		}
	});
}
/**
* Initiates Google Drive Sign-In popup with required Drive scopes
*/
async function signInWithGoogleDrive() {
	try {
		isSigningIn = true;
		const provider = getDriveAuthProvider();
		const result = await signInWithPopup(auth, provider);
		const credential = GoogleAuthProvider.credentialFromResult(result);
		if (!credential?.accessToken) throw new Error("Could not acquire Google Drive access token from authentication result.");
		cachedDriveAccessToken = credential.accessToken;
		logger.info("Drive", "Google Drive access token acquired successfully.");
		return {
			user: result.user,
			accessToken: cachedDriveAccessToken
		};
	} catch (error) {
		logger.error("Drive", "Google Drive authentication error:", error);
		throw error;
	} finally {
		isSigningIn = false;
	}
}
/**
* Returns the active in-memory Google Drive access token
*/
function getDriveAccessToken() {
	return cachedDriveAccessToken;
}
/**
* Signs out and clears the in-memory access token
*/
async function logoutDrive() {
	cachedDriveAccessToken = null;
}
/**
* Lists files and folders from Google Drive
*/
async function listDriveFiles(options) {
	const token = getDriveAccessToken();
	if (!token) throw new Error("Authentication required. Please sign in with Google to access Google Drive.");
	const pageSize = options?.pageSize || 30;
	let q = "trashed = false";
	if (options?.folderId && options.folderId !== "root") q += ` and '${options.folderId}' in parents`;
	if (options?.searchQuery && options.searchQuery.trim()) {
		const escaped = options.searchQuery.trim().replace(/'/g, "\\'");
		q += ` and name contains '${escaped}'`;
	}
	const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&pageSize=${pageSize}&fields=${encodeURIComponent("files(id, name, mimeType, size, createdTime, modifiedTime, webViewLink, webContentLink, iconLink, thumbnailLink, owners)")}&orderBy=folder,modifiedTime desc`;
	const response = await fetch(url, {
		method: "GET",
		headers: {
			Authorization: `Bearer ${token}`,
			Accept: "application/json"
		}
	});
	if (!response.ok) {
		if (response.status === 401) {
			cachedDriveAccessToken = null;
			throw new Error("Your Google Drive authorization has expired. Please sign in again.");
		}
		const errBody = await response.json().catch(() => ({}));
		throw new Error(errBody?.error?.message || `Failed to fetch Drive files: HTTP ${response.status}`);
	}
	return ((await response.json()).files || []).map((f) => ({
		id: f.id,
		name: f.name,
		mimeType: f.mimeType,
		size: f.size,
		createdTime: f.createdTime,
		modifiedTime: f.modifiedTime,
		webViewLink: f.webViewLink,
		webContentLink: f.webContentLink,
		iconLink: f.iconLink,
		thumbnailLink: f.thumbnailLink,
		isFolder: f.mimeType === "application/vnd.google-apps.folder",
		owners: f.owners
	}));
}
/**
* Uploads a file to Google Drive using the multipart upload endpoint
*/
async function uploadFileToDrive(file, folderId, onProgress) {
	const token = getDriveAccessToken();
	if (!token) throw new Error("Authentication required. Please sign in with Google to upload to Google Drive.");
	const metadata = {
		name: file.name,
		mimeType: file.type || "application/octet-stream",
		description: "Uploaded via Ganesh Mitra Mandali Portal, H. Hosahalli"
	};
	if (folderId && folderId !== "root") metadata.parents = [folderId];
	const boundary = "-------314159265358979323846";
	const delimiter = `\r\n--${boundary}\r\n`;
	const closeDelimiter = `\r\n--${boundary}--`;
	const fileData = await file.arrayBuffer();
	const multipartRequestBody = new Blob([
		delimiter,
		"Content-Type: application/json; charset=UTF-8\r\n\r\n",
		JSON.stringify(metadata),
		delimiter,
		`Content-Type: ${file.type || "application/octet-stream"}\r\n`,
		"Content-Transfer-Encoding: base64\r\n\r\n",
		arrayBufferToBase64(fileData),
		closeDelimiter
	]);
	if (onProgress) onProgress(40);
	const response = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,size,webViewLink,iconLink,thumbnailLink,modifiedTime", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${token}`,
			"Content-Type": `multipart/related; boundary=${boundary}`
		},
		body: multipartRequestBody
	});
	if (onProgress) onProgress(90);
	if (!response.ok) {
		const errBody = await response.json().catch(() => ({}));
		throw new Error(errBody?.error?.message || `Failed to upload file to Drive: HTTP ${response.status}`);
	}
	const data = await response.json();
	if (onProgress) onProgress(100);
	return {
		id: data.id,
		name: data.name,
		mimeType: data.mimeType,
		size: data.size,
		webViewLink: data.webViewLink,
		iconLink: data.iconLink,
		thumbnailLink: data.thumbnailLink,
		modifiedTime: data.modifiedTime,
		isFolder: data.mimeType === "application/vnd.google-apps.folder"
	};
}
/**
* Creates a new folder in Google Drive
*/
async function createDriveFolder(folderName, parentFolderId) {
	const token = getDriveAccessToken();
	if (!token) throw new Error("Authentication required. Please sign in with Google to create a folder.");
	const metadata = {
		name: folderName.trim(),
		mimeType: "application/vnd.google-apps.folder",
		description: "Mandali folder created via Ganesh Mitra Mandali Portal"
	};
	if (parentFolderId && parentFolderId !== "root") metadata.parents = [parentFolderId];
	const response = await fetch("https://www.googleapis.com/drive/v3/files?fields=id,name,mimeType,webViewLink,createdTime,modifiedTime", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${token}`,
			"Content-Type": "application/json"
		},
		body: JSON.stringify(metadata)
	});
	if (!response.ok) {
		const errBody = await response.json().catch(() => ({}));
		throw new Error(errBody?.error?.message || `Failed to create folder: HTTP ${response.status}`);
	}
	const data = await response.json();
	return {
		id: data.id,
		name: data.name,
		mimeType: data.mimeType,
		webViewLink: data.webViewLink,
		modifiedTime: data.modifiedTime,
		isFolder: true
	};
}
/**
* Permanently deletes a file from Google Drive
* (Caller MUST provide an explicit user confirmation dialog before calling this method)
*/
async function deleteDriveFile(fileId) {
	const token = getDriveAccessToken();
	if (!token) throw new Error("Authentication required to delete file from Google Drive.");
	const response = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
		method: "DELETE",
		headers: { Authorization: `Bearer ${token}` }
	});
	if (!response.ok && response.status !== 204 && response.status !== 404) {
		const errBody = await response.json().catch(() => ({}));
		throw new Error(errBody?.error?.message || `Failed to delete file from Google Drive: HTTP ${response.status}`);
	}
}
/**
* Helper to encode ArrayBuffer as base64 string
*/
function arrayBufferToBase64(buffer) {
	let binary = "";
	const bytes = new Uint8Array(buffer);
	const len = bytes.byteLength;
	for (let i = 0; i < len; i++) binary += String.fromCharCode(bytes[i]);
	return btoa(binary);
}
//#endregion
//#region src/views/DriveView.tsx
var DriveView = ({ onNavigate }) => {
	const { currentUser } = useAuth();
	const [isAuthenticated, setIsAuthenticated] = (0, import_react.useState)(() => !!getDriveAccessToken());
	const [isSigningIn, setIsSigningIn] = (0, import_react.useState)(false);
	const [authError, setAuthError] = (0, import_react.useState)(null);
	const [files, setFiles] = (0, import_react.useState)([]);
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const [loadError, setLoadError] = (0, import_react.useState)(null);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [activeFilter, setActiveFilter] = (0, import_react.useState)("all");
	const [breadcrumbs, setBreadcrumbs] = (0, import_react.useState)([{
		id: "root",
		name: "Mandali Drive Root"
	}]);
	const currentFolderId = breadcrumbs[breadcrumbs.length - 1].id;
	const [showUploadModal, setShowUploadModal] = (0, import_react.useState)(false);
	const [selectedFile, setSelectedFile] = (0, import_react.useState)(null);
	const [isUploading, setIsUploading] = (0, import_react.useState)(false);
	const [uploadProgress, setUploadProgress] = (0, import_react.useState)(0);
	const [uploadError, setUploadError] = (0, import_react.useState)(null);
	const [uploadSuccess, setUploadSuccess] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	const [showFolderModal, setShowFolderModal] = (0, import_react.useState)(false);
	const [newFolderName, setNewFolderName] = (0, import_react.useState)("");
	const [isCreatingFolder, setIsCreatingFolder] = (0, import_react.useState)(false);
	const [folderError, setFolderError] = (0, import_react.useState)(null);
	const [fileToDelete, setFileToDelete] = (0, import_react.useState)(null);
	const [isDeleting, setIsDeleting] = (0, import_react.useState)(false);
	const [deleteError, setDeleteError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const unsubscribe = initDriveAuth((user, token) => {
			setIsAuthenticated(!!token);
		});
		return () => unsubscribe();
	}, []);
	const loadFiles = (0, import_react.useCallback)(async () => {
		if (!getDriveAccessToken()) {
			setIsAuthenticated(false);
			return;
		}
		setIsLoading(true);
		setLoadError(null);
		try {
			const items = await listDriveFiles({
				folderId: currentFolderId === "root" ? void 0 : currentFolderId,
				searchQuery: searchQuery.trim() || void 0
			});
			setFiles(items);
		} catch (err) {
			logger.error("DriveView", "Error fetching files:", err);
			if (err.message && err.message.includes("expired")) setIsAuthenticated(false);
			setLoadError(err.message || "Failed to fetch files from Google Drive.");
		} finally {
			setIsLoading(false);
		}
	}, [currentFolderId, searchQuery]);
	(0, import_react.useEffect)(() => {
		if (isAuthenticated) loadFiles();
	}, [isAuthenticated, loadFiles]);
	const handleGoogleSignIn = async () => {
		setIsSigningIn(true);
		setAuthError(null);
		try {
			const { accessToken } = await signInWithGoogleDrive();
			if (accessToken) setIsAuthenticated(true);
		} catch (err) {
			logger.error("DriveView", "Sign in failed:", err);
			setAuthError(err.message || "Sign in failed. Please try again.");
		} finally {
			setIsSigningIn(false);
		}
	};
	const handleSignOut = async () => {
		await logoutDrive();
		setIsAuthenticated(false);
		setFiles([]);
		setBreadcrumbs([{
			id: "root",
			name: "Mandali Drive Root"
		}]);
	};
	const handleOpenFolder = (folder) => {
		setBreadcrumbs((prev) => [...prev, {
			id: folder.id,
			name: folder.name
		}]);
	};
	const handleBreadcrumbClick = (index) => {
		setBreadcrumbs((prev) => prev.slice(0, index + 1));
	};
	const handleFileChange = (e) => {
		if (e.target.files && e.target.files[0]) {
			setSelectedFile(e.target.files[0]);
			setUploadError(null);
			setUploadSuccess(false);
		}
	};
	const handleExecuteUpload = async () => {
		if (!selectedFile) return;
		setIsUploading(true);
		setUploadError(null);
		setUploadProgress(10);
		try {
			await uploadFileToDrive(selectedFile, currentFolderId === "root" ? void 0 : currentFolderId, (pct) => setUploadProgress(pct));
			setUploadSuccess(true);
			setSelectedFile(null);
			if (fileInputRef.current) fileInputRef.current.value = "";
			setTimeout(() => {
				setShowUploadModal(false);
				setUploadSuccess(false);
				loadFiles();
			}, 1200);
		} catch (err) {
			logger.error("DriveView", "Upload failed:", err);
			setUploadError(err.message || "Failed to upload file.");
		} finally {
			setIsUploading(false);
		}
	};
	const handleCreateFolder = async (e) => {
		e.preventDefault();
		if (!newFolderName.trim()) return;
		setIsCreatingFolder(true);
		setFolderError(null);
		try {
			await createDriveFolder(newFolderName.trim(), currentFolderId === "root" ? void 0 : currentFolderId);
			setNewFolderName("");
			setShowFolderModal(false);
			loadFiles();
		} catch (err) {
			logger.error("DriveView", "Create folder failed:", err);
			setFolderError(err.message || "Failed to create folder.");
		} finally {
			setIsCreatingFolder(false);
		}
	};
	const handleConfirmDelete = async () => {
		if (!fileToDelete) return;
		setIsDeleting(true);
		setDeleteError(null);
		try {
			await deleteDriveFile(fileToDelete.id);
			setFileToDelete(null);
			loadFiles();
		} catch (err) {
			logger.error("DriveView", "Delete failed:", err);
			setDeleteError(err.message || "Failed to delete file from Google Drive.");
		} finally {
			setIsDeleting(false);
		}
	};
	const renderFileIcon = (item) => {
		if (item.isFolder) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "w-8 h-8 text-amber-500 fill-amber-100 dark:fill-amber-950/60 shrink-0" });
		if (item.mimeType.startsWith("image/")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image$1, { className: "w-8 h-8 text-rose-500 shrink-0" });
		if (item.mimeType.includes("spreadsheet") || item.mimeType.includes("csv") || item.name.endsWith(".xlsx")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "w-8 h-8 text-emerald-600 shrink-0" });
		if (item.mimeType.includes("pdf") || item.mimeType.includes("document") || item.name.endsWith(".pdf")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-8 h-8 text-blue-600 shrink-0" });
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(File, { className: "w-8 h-8 text-slate-400 shrink-0" });
	};
	const filteredFiles = files.filter((item) => {
		if (activeFilter === "folders") return item.isFolder;
		if (activeFilter === "images") return item.mimeType.startsWith("image/");
		if (activeFilter === "documents") return item.mimeType.includes("pdf") || item.mimeType.includes("document") || item.mimeType.includes("text") || item.name.endsWith(".pdf") || item.name.endsWith(".docx");
		if (activeFilter === "spreadsheets") return item.mimeType.includes("spreadsheet") || item.mimeType.includes("csv") || item.name.endsWith(".xlsx");
		return true;
	});
	const formatFileSize = (bytes) => {
		if (!bytes) return "--";
		const num = parseInt(bytes, 10);
		if (isNaN(num)) return "--";
		if (num < 1024) return `${num} B`;
		if (num < 1048576) return `${(num / 1024).toFixed(1)} KB`;
		return `${(num / 1048576).toFixed(1)} MB`;
	};
	const formatDate = (dateStr) => {
		if (!dateStr) return "--";
		try {
			return new Date(dateStr).toLocaleDateString(void 0, {
				month: "short",
				day: "numeric",
				year: "numeric"
			});
		} catch {
			return dateStr;
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-24 space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 p-6 text-white shadow-lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-semibold tracking-wide uppercase",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Google Drive Integration" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl sm:text-3xl font-extrabold tracking-tight",
								children: "Mandali Document & Photo Archive"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-amber-100 text-sm max-w-2xl",
								children: "Centralized Google Drive repository for Ganesh Mitra Mandali, H. Hosahalli. Browse circulars, pooja receipts, audited accounts, and high-resolution festival celebration photos with user permission."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 shrink-0",
						children: isAuthenticated ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleSignOut,
							className: "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-xs border border-white/30 text-white text-xs font-semibold transition active:scale-95",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Disconnect Drive" })]
						}) : null
					})]
				})
			}),
			!isAuthenticated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center shadow-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-md mx-auto space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-8 h-8" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-bold text-slate-900 dark:text-white",
								children: "Connect Google Drive"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-600 dark:text-slate-400",
								children: "Sign in with your Google Account to view, upload, and organize Mandali circulars, celebration photos, and festival receipts directly from Google Drive."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-amber-50/70 dark:bg-slate-800/80 rounded-xl p-4 text-xs text-slate-600 dark:text-slate-300 text-left space-y-2 border border-amber-200/50 dark:border-slate-700",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 font-semibold text-amber-900 dark:text-amber-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Privacy & Access Control" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your Google Drive files are accessed directly in your browser. Access tokens are held securely in-memory and are never stored on external servers or local storage." })]
						}),
						authError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl text-xs text-red-700 dark:text-red-300 flex items-center gap-2 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: authError })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center pt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleGoogleSignIn,
								disabled: isSigningIn,
								className: "group relative inline-flex items-center justify-center gap-3 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-100 font-medium text-sm shadow-sm transition active:scale-98 disabled:opacity-50 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-5 h-5 flex items-center justify-center shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										version: "1.1",
										xmlns: "http://www.w3.org/2000/svg",
										viewBox: "0 0 48 48",
										className: "w-5 h-5 block",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												fill: "#EA4335",
												d: "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												fill: "#4285F4",
												d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												fill: "#FBBC05",
												d: "M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												fill: "#34A853",
												d: "M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
											})
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSigningIn ? "Connecting to Google..." : "Sign in with Google" })]
							})
						})
					]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-xs space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 overflow-x-auto py-1",
							children: breadcrumbs.map((crumb, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [idx > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => handleBreadcrumbClick(idx),
								className: `whitespace-nowrap px-2 py-1 rounded-lg transition ${idx === breadcrumbs.length - 1 ? "font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800" : "hover:text-amber-600 dark:hover:text-amber-400"}`,
								children: crumb.name
							})] }, crumb.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowFolderModal(true),
									className: "flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition active:scale-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderPlus, { className: "w-4 h-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "New Folder" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowUploadModal(true),
									className: "flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 shadow-xs transition active:scale-95",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload File" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: loadFiles,
									disabled: isLoading,
									className: "p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition active:scale-95",
									title: "Refresh Files",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `w-4 h-4 ${isLoading ? "animate-spin" : ""}` })
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1 max-w-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								placeholder: "Search files by name...",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								className: "w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 overflow-x-auto text-xs pb-1 sm:pb-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setActiveFilter("all"),
									className: `px-2.5 py-1 rounded-lg font-medium transition ${activeFilter === "all" ? "bg-amber-600 text-white" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
									children: [
										"All (",
										files.length,
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setActiveFilter("folders"),
									className: `px-2.5 py-1 rounded-lg font-medium transition ${activeFilter === "folders" ? "bg-amber-600 text-white" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
									children: "Folders"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setActiveFilter("documents"),
									className: `px-2.5 py-1 rounded-lg font-medium transition ${activeFilter === "documents" ? "bg-amber-600 text-white" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
									children: "Docs & Circulars"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setActiveFilter("images"),
									className: `px-2.5 py-1 rounded-lg font-medium transition ${activeFilter === "images" ? "bg-amber-600 text-white" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
									children: "Photos"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setActiveFilter("spreadsheets"),
									className: `px-2.5 py-1 rounded-lg font-medium transition ${activeFilter === "spreadsheets" ? "bg-amber-600 text-white" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
									children: "Receipts & Accounts"
								})
							]
						})]
					})]
				}), isLoading && files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-8 h-8 text-amber-600 animate-spin mx-auto mb-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-slate-700 dark:text-slate-300",
						children: "Fetching Google Drive items..."
					})]
				}) : loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 bg-red-50 dark:bg-red-950/40 rounded-2xl border border-red-200 dark:border-red-800 text-center space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-8 h-8 text-red-600 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-red-800 dark:text-red-300",
							children: loadError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: loadFiles,
							className: "px-4 py-2 rounded-xl text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition",
							children: "Try Again"
						})
					]
				}) : filteredFiles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { className: "w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto stroke-1" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-slate-800 dark:text-slate-200",
							children: "No files found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto",
							children: searchQuery ? `No items match "${searchQuery}". Try a different keyword.` : "This folder is currently empty. Upload circulars, receipts, or photos to get started."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowUploadModal(true),
							className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload First File" })]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
					children: filteredFiles.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:shadow-md hover:border-amber-300 dark:hover:border-amber-700 transition-all flex flex-col justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [file.thumbnailLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: file.thumbnailLink,
								alt: file.name,
								className: "w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
							}) : renderFileIcon(file), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [file.isFolder ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => handleOpenFolder(file),
									className: "text-left font-bold text-sm text-slate-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 line-clamp-1 transition",
									children: file.name
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-semibold text-sm text-slate-900 dark:text-white line-clamp-1",
									children: file.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: file.isFolder ? "Folder" : formatFileSize(file.size) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "•" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDate(file.modifiedTime) })
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs",
							children: [file.isFolder ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleOpenFolder(file),
								className: "text-amber-600 dark:text-amber-400 font-semibold hover:underline flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Folder" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5" })]
							}) : file.webViewLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: file.webViewLink,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 font-medium transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open in Drive" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-400",
								children: "Available in Drive"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setFileToDelete(file),
								className: "p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition",
								title: `Delete "${file.name}"`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
							})]
						})]
					}, file.id))
				})]
			}),
			showUploadModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-5 h-5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-base text-slate-900 dark:text-white",
									children: "Upload to Mandali Drive"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowUploadModal(false),
								className: "p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
									children: ["Target Folder: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-amber-600",
										children: breadcrumbs[breadcrumbs.length - 1].name
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									onClick: () => fileInputRef.current?.click(),
									className: "border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-amber-500 rounded-2xl p-6 text-center cursor-pointer transition bg-slate-50 dark:bg-slate-800/50",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: fileInputRef,
											type: "file",
											onChange: handleFileChange,
											className: "hidden"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-8 h-8 text-slate-400 mx-auto mb-2" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-medium text-slate-700 dark:text-slate-300",
											children: selectedFile ? selectedFile.name : "Click to select a document, receipt, or photo"
										}),
										selectedFile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-slate-500 mt-1",
											children: [(selectedFile.size / 1024).toFixed(1), " KB"]
										})
									]
								}),
								uploadProgress > 0 && isUploading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "bg-amber-600 h-full transition-all duration-300",
											style: { width: `${uploadProgress}%` }
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 text-right",
										children: [uploadProgress, "%"]
									})]
								}),
								uploadError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-red-50 dark:bg-red-950/40 rounded-xl text-xs text-red-700 dark:text-red-300 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadError })]
								}),
								uploadSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-4 h-4 shrink-0 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "File uploaded successfully!" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowUploadModal(false),
								disabled: isUploading,
								className: "px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleExecuteUpload,
								disabled: !selectedFile || isUploading,
								className: "px-5 py-2 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 disabled:opacity-50 transition active:scale-95",
								children: isUploading ? "Uploading..." : "Upload Now"
							})]
						})
					]
				})
			}),
			showFolderModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleCreateFolder,
					className: "bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderPlus, { className: "w-5 h-5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-base text-slate-900 dark:text-white",
									children: "Create New Folder"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowFolderModal(false),
								className: "p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-semibold text-slate-700 dark:text-slate-300",
									children: "Folder Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									placeholder: "e.g. 2026 Festival Circulars, Pooja Receipts",
									value: newFolderName,
									onChange: (e) => setNewFolderName(e.target.value),
									className: "w-full px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
								}),
								folderError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-red-50 dark:bg-red-950/40 rounded-xl text-xs text-red-700 dark:text-red-300 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: folderError })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowFolderModal(false),
								disabled: isCreatingFolder,
								className: "px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: !newFolderName.trim() || isCreatingFolder,
								className: "px-5 py-2 rounded-xl text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 disabled:opacity-50 transition active:scale-95",
								children: isCreatingFolder ? "Creating..." : "Create Folder"
							})]
						})
					]
				})
			}),
			fileToDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 border border-red-200 dark:border-red-900 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/80 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-5 h-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-bold text-base text-slate-900 dark:text-white",
								children: "Confirm Permanent Deletion"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400",
								children: "Google Drive Destructive Operation"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 bg-red-50 dark:bg-red-950/40 rounded-xl text-xs text-red-800 dark:text-red-200 space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-semibold",
									children: [
										"Are you sure you want to delete this ",
										fileToDelete.isFolder ? "folder" : "file",
										" from Google Drive?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-[11px] bg-red-100/60 dark:bg-red-900/40 p-1.5 rounded truncate",
									children: fileToDelete.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-red-600 dark:text-red-400",
									children: "This action permanently deletes the item from your Google Drive account and cannot be undone."
								})
							]
						}),
						deleteError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 bg-red-100 dark:bg-red-900/60 rounded-xl text-xs text-red-800 dark:text-red-200 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 shrink-0 text-red-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: deleteError })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setFileToDelete(null),
								disabled: isDeleting,
								className: "px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition",
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleConfirmDelete,
								disabled: isDeleting,
								className: "inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 transition active:scale-95 shadow-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDeleting ? "Deleting..." : "Yes, Delete Item" })]
							})]
						})
					]
				})
			})
		]
	});
};
//#endregion
//#region src/views/CulturalAartiView.tsx
var PROGRAM_CATEGORIES = [
	"Stage Performance / ವೇದಿಕೆ ಕಾರ್ಯಕ್ರಮ",
	"Dance & Music / ನೃತ್ಯ ಮತ್ತು ಸಂಗೀತ",
	"Devotional & Bhajan / ಭಜನೆ ಮತ್ತು ಭಕ್ತಿಗೀತೆ",
	"Drama & Skit / ನಾಟಕ ಮತ್ತು ಕಲೆ",
	"Competition & Games / ಸ್ಪರ್ಧೆ ಮತ್ತು ಆಟಗಳು",
	"Youth & Sports / ಯುವ ಮತ್ತು ಕ್ರೀಡೆ",
	"Special Program / ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮ"
];
var CulturalAartiView = ({ programs = [], registrations = [], onOpenAuth }) => {
	const { currentUser, isLoggedIn, isAdmin } = useAuth();
	const { tr } = useLanguage();
	const [selectedCategoryFilter, setSelectedCategoryFilter] = (0, import_react.useState)("all");
	const [showProgramModal, setShowProgramModal] = (0, import_react.useState)(false);
	const [editingProgram, setEditingProgram] = (0, import_react.useState)(null);
	const [progTitle, setProgTitle] = (0, import_react.useState)("");
	const [progCategory, setProgCategory] = (0, import_react.useState)(PROGRAM_CATEGORIES[0]);
	const [progDay, setProgDay] = (0, import_react.useState)("");
	const [progTime, setProgTime] = (0, import_react.useState)("");
	const [progVenue, setProgVenue] = (0, import_react.useState)("Main Utsav Stage, H. Hosahalli");
	const [progAgeGroup, setProgAgeGroup] = (0, import_react.useState)("Open for All Villagers");
	const [progDescription, setProgDescription] = (0, import_react.useState)("");
	const [progCoordinatorName, setProgCoordinatorName] = (0, import_react.useState)("");
	const [progCoordinatorPhone, setProgCoordinatorPhone] = (0, import_react.useState)("");
	const [isSavingProgram, setIsSavingProgram] = (0, import_react.useState)(false);
	const [progError, setProgError] = (0, import_react.useState)(null);
	const [progSuccess, setProgSuccess] = (0, import_react.useState)(null);
	const [showRegisterModal, setShowRegisterModal] = (0, import_react.useState)(false);
	const [selectedProgramForReg, setSelectedProgramForReg] = (0, import_react.useState)(null);
	const [participantName, setParticipantName] = (0, import_react.useState)(currentUser?.fullName || "");
	const [ageGroup, setAgeGroup] = (0, import_react.useState)("Open / Village");
	const [phone, setPhone] = (0, import_react.useState)(currentUser?.mobileNumber || "");
	const [villageStreet, setVillageStreet] = (0, import_react.useState)(currentUser?.villageAddress || "H. Hosahalli");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [isRegistering, setIsRegistering] = (0, import_react.useState)(false);
	const [regSuccess, setRegSuccess] = (0, import_react.useState)(null);
	const [regError, setRegError] = (0, import_react.useState)(null);
	const [localPrograms, setLocalPrograms] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("gmm_local_cultural_programs");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});
	const [deletedProgramIds, setDeletedProgramIds] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("gmm_deleted_cultural_programs");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});
	const [localRegistrations, setLocalRegistrations] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("gmm_local_comp_registrations");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});
	const [deletedRegIds, setDeletedRegIds] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem("gmm_deleted_comp_registrations");
			return saved ? JSON.parse(saved) : [];
		} catch {
			return [];
		}
	});
	const saveLocalPrograms = (updater) => {
		setLocalPrograms((prev) => {
			const next = updater(prev);
			try {
				localStorage.setItem("gmm_local_cultural_programs", JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const markProgramDeleted = (id) => {
		setDeletedProgramIds((prev) => {
			const next = Array.from(/* @__PURE__ */ new Set([...prev, id]));
			try {
				localStorage.setItem("gmm_deleted_cultural_programs", JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const saveLocalRegistrations = (updater) => {
		setLocalRegistrations((prev) => {
			const next = updater(prev);
			try {
				localStorage.setItem("gmm_local_comp_registrations", JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const markRegDeleted = (id) => {
		setDeletedRegIds((prev) => {
			const next = Array.from(/* @__PURE__ */ new Set([...prev, id]));
			try {
				localStorage.setItem("gmm_deleted_comp_registrations", JSON.stringify(next));
			} catch {}
			return next;
		});
	};
	const mergedPrograms = (0, import_react.useMemo)(() => {
		const deletedSet = new Set(deletedProgramIds);
		const map = /* @__PURE__ */ new Map();
		programs.forEach((p) => {
			if (!deletedSet.has(p.id)) map.set(p.id, p);
		});
		localPrograms.forEach((lp) => {
			if (!deletedSet.has(lp.id)) map.set(lp.id, lp);
		});
		return Array.from(map.values()).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
	}, [
		programs,
		localPrograms,
		deletedProgramIds
	]);
	const mergedRegistrations = (0, import_react.useMemo)(() => {
		const deletedSet = new Set(deletedRegIds);
		const map = /* @__PURE__ */ new Map();
		registrations.forEach((r) => {
			if (!deletedSet.has(r.id)) map.set(r.id, r);
		});
		localRegistrations.forEach((lr) => {
			if (!deletedSet.has(lr.id)) map.set(lr.id, lr);
		});
		return Array.from(map.values());
	}, [
		registrations,
		localRegistrations,
		deletedRegIds
	]);
	const filteredPrograms = (0, import_react.useMemo)(() => {
		if (selectedCategoryFilter === "all") return mergedPrograms;
		return mergedPrograms.filter((p) => p.category === selectedCategoryFilter);
	}, [mergedPrograms, selectedCategoryFilter]);
	const handleOpenAddProgramModal = () => {
		setEditingProgram(null);
		setProgTitle("");
		setProgCategory(PROGRAM_CATEGORIES[0]);
		setProgDay("Day 1 (Ganesh Chaturthi)");
		setProgTime("7:00 PM - 9:30 PM");
		setProgVenue("Main Utsav Stage, H. Hosahalli");
		setProgAgeGroup("Open for All Villagers");
		setProgDescription("");
		setProgCoordinatorName(currentUser?.fullName || "");
		setProgCoordinatorPhone(currentUser?.mobileNumber || "");
		setProgError(null);
		setProgSuccess(null);
		setShowProgramModal(true);
	};
	const handleOpenEditProgramModal = (program) => {
		setEditingProgram(program);
		setProgTitle(program.title);
		setProgCategory(program.category || PROGRAM_CATEGORIES[0]);
		setProgDay(program.scheduleDay);
		setProgTime(program.scheduleTime);
		setProgVenue(program.venue);
		setProgAgeGroup(program.ageGroup || "Open for All Villagers");
		setProgDescription(program.description || "");
		setProgCoordinatorName(program.coordinatorName || currentUser?.fullName || "");
		setProgCoordinatorPhone(program.coordinatorPhone || "");
		setProgError(null);
		setProgSuccess(null);
		setShowProgramModal(true);
	};
	const handleSaveProgramSubmit = async (e) => {
		if (e) e.preventDefault();
		if (isSavingProgram) return;
		const finalTitle = progTitle.trim() || (progDescription.trim() ? progDescription.trim().slice(0, 45) : progCategory.split(" / ")[0]);
		const finalDay = progDay.trim() || "Day 1 (Ganesh Chaturthi)";
		const finalTime = progTime.trim() || "7:00 PM - 9:30 PM";
		const finalVenue = progVenue.trim() || "Main Utsav Stage, H. Hosahalli";
		const finalAgeGroup = progAgeGroup.trim() || "Open for All Villagers";
		const actorUid = currentUser?.uid || "mandali_member";
		const coordinatorDisplay = progCoordinatorName.trim() || currentUser?.fullName || "Mandali Coordinator";
		const actorName = currentUser?.fullName || coordinatorDisplay;
		setIsSavingProgram(true);
		setProgError(null);
		try {
			if (editingProgram) {
				const updatedFields = {
					title: finalTitle,
					category: progCategory,
					scheduleDay: finalDay,
					scheduleTime: finalTime,
					venue: finalVenue,
					ageGroup: finalAgeGroup,
					description: progDescription.trim(),
					coordinatorName: coordinatorDisplay,
					coordinatorPhone: progCoordinatorPhone.trim() || void 0
				};
				const updatedProg = {
					...editingProgram,
					...updatedFields
				};
				saveLocalPrograms((prev) => {
					return prev.some((p) => p.id === editingProgram.id) ? prev.map((p) => p.id === editingProgram.id ? updatedProg : p) : [updatedProg, ...prev];
				});
				setShowProgramModal(false);
				setIsSavingProgram(false);
				updateCulturalProgram(editingProgram.id, updatedFields, actorUid, actorName);
			} else {
				const tempId = `prog_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
				const createdAt = (/* @__PURE__ */ new Date()).toISOString();
				const newProgramData = {
					title: finalTitle,
					category: progCategory,
					scheduleDay: finalDay,
					scheduleTime: finalTime,
					venue: finalVenue,
					ageGroup: finalAgeGroup,
					description: progDescription.trim(),
					coordinatorName: coordinatorDisplay,
					coordinatorPhone: progCoordinatorPhone.trim() || void 0,
					createdBy: actorUid,
					creatorName: actorName
				};
				const optimisticProgram = {
					id: tempId,
					...newProgramData,
					createdAt
				};
				saveLocalPrograms((prev) => [optimisticProgram, ...prev]);
				setSelectedCategoryFilter("all");
				setShowProgramModal(false);
				setIsSavingProgram(false);
				createCulturalProgram(newProgramData, actorUid, actorName).then((firestoreId) => {
					if (firestoreId && firestoreId !== tempId) saveLocalPrograms((prev) => prev.map((p) => p.id === tempId ? {
						...p,
						id: firestoreId
					} : p));
				}).catch(() => {});
			}
		} catch (err) {
			setProgError(err?.message || "Failed to save cultural program. Please try again.");
			setIsSavingProgram(false);
		}
	};
	const handleDeleteProgram = async (program) => {
		const actorUid = currentUser?.uid || "mandali_member";
		const actorName = currentUser?.fullName || "Mandali Member";
		markProgramDeleted(program.id);
		saveLocalPrograms((prev) => prev.filter((p) => p.id !== program.id));
		if (editingProgram?.id === program.id) {
			setShowProgramModal(false);
			setEditingProgram(null);
		}
		deleteCulturalProgram(program.id, actorUid, actorName);
	};
	const handleClearAllPrograms = async () => {
		const actorUid = currentUser?.uid || "mandali_member";
		const actorName = currentUser?.fullName || "Mandali Member";
		const allIds = mergedPrograms.map((p) => p.id);
		allIds.forEach((id) => markProgramDeleted(id));
		saveLocalPrograms(() => []);
		for (const id of allIds) deleteCulturalProgram(id, actorUid, actorName);
	};
	const handleOpenRegistrationForProgram = (program) => {
		setSelectedProgramForReg(program);
		setParticipantName(currentUser?.fullName || "");
		setPhone(currentUser?.mobileNumber || "");
		setAgeGroup(program.ageGroup || "Open / Village");
		setRegError(null);
		setRegSuccess(null);
		setShowRegisterModal(true);
	};
	const handleRegisterSubmit = async (e) => {
		if (e) e.preventDefault();
		if (!selectedProgramForReg || isRegistering) return;
		const finalParticipantName = participantName.trim() || currentUser?.fullName || "Village Participant";
		const finalPhone = phone.trim() || currentUser?.mobileNumber || "9880035450";
		setIsRegistering(true);
		setRegError(null);
		const tempRegId = `reg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
		const regPayload = {
			eventId: selectedProgramForReg.id,
			eventName: selectedProgramForReg.title,
			participantName: finalParticipantName,
			ageGroup: ageGroup.trim() || "Open / Village",
			phone: finalPhone,
			villageStreet: villageStreet.trim() || "H. Hosahalli",
			notes: notes.trim() || void 0,
			registeredBy: currentUser?.uid || "member"
		};
		const optimisticReg = {
			id: tempRegId,
			...regPayload,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		saveLocalRegistrations((prev) => [optimisticReg, ...prev]);
		setNotes("");
		setShowRegisterModal(false);
		setIsRegistering(false);
		registerForCompetition(regPayload).then((firestoreId) => {
			if (firestoreId && firestoreId !== tempRegId) saveLocalRegistrations((prev) => prev.map((r) => r.id === tempRegId ? {
				...r,
				id: firestoreId
			} : r));
		}).catch(() => {});
	};
	const handleDeleteRegistration = async (regId) => {
		markRegDeleted(regId);
		saveLocalRegistrations((prev) => prev.filter((r) => r.id !== regId));
		deleteCompetitionRegistration(regId);
	};
	const handleSetWinner = async (regId, rank) => {
		const actorUid = currentUser?.uid || "mandali_member";
		const actorName = currentUser?.fullName || "Mandali Member";
		saveLocalRegistrations((prev) => prev.map((r) => r.id === regId ? {
			...r,
			winnerRank: rank || void 0
		} : r));
		await updateCompetitionWinner(regId, rank, actorUid, actorName);
	};
	const handleShareProgramOnWhatsApp = (program) => {
		const text = `🎭 *${program.title}* — Ganesh Mitra Mandali (H. Hosahalli)\n📅 Day/Date: ${program.scheduleDay}\n⏰ Time: ${program.scheduleTime}\n📍 Venue: ${program.venue}\n👤 Coordinator: ${program.coordinatorName}${program.coordinatorPhone ? ` (${program.coordinatorPhone})` : ""}\n${program.description ? `\n📝 ${program.description}` : ""}`;
		window.location.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
	};
	const handleQuickRemindProgram = async (program) => {
		const remindTime = new Date(Date.now() + 9e5).toISOString();
		await createReminder({
			title: `${program.title} (${program.scheduleDay})`,
			message: `Cultural Program at ${program.scheduleTime} · ${program.venue}. Coordinator: ${program.coordinatorName}`,
			remindAt: remindTime,
			category: "Cultural",
			createdBy: currentUser?.uid || "member",
			creatorName: currentUser?.fullName || "Mandali Member"
		}, currentUser?.uid || "member", currentUser?.fullName || "Mandali Member");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6 pb-12 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 rounded-3xl bg-gradient-to-r from-amber-700 via-red-700 to-red-900 text-white shadow-lg border border-amber-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-1.5 text-amber-200 text-xs font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("H. Hosahalli Ganesh Utsav Cultural Schedule", "ಹೆಚ್. ಹೊಸಹಳ್ಳಿ ಗಣೇಶೋತ್ಸವ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳ ವೇಳಾಪಟ್ಟಿ") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-xl sm:text-2xl font-extrabold tracking-tight",
							children: tr("Utsav Cultural Programs", "ಉತ್ಸವದ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-amber-100/90 max-w-xl leading-relaxed",
							children: tr("Members and administrators can add, schedule, and manage cultural programs, stage events, bhajans, and competitions as per the Mandali program.", "ಮಂಡಳಿಯ ಸದಸ್ಯರು ಮತ್ತು ಆಡಳಿತಗಾರರು ತಮ್ಮ ಕಾರ್ಯಕ್ರಮದ ವೇಳಾಪಟ್ಟಿಗೆ ಅನುಗುಣವಾಗಿ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ನೃತ್ಯ, ಭಜನೆ ಮತ್ತು ಸ್ಪರ್ಧೆಗಳನ್ನು ಇಲ್ಲಿ ಸೇರಿಸಬಹುದು.")
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleOpenAddProgramModal,
					className: "px-4 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-extrabold text-xs shadow-md flex items-center gap-2 self-start sm:self-auto shrink-0 transition active:scale-95 cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4 stroke-[2.5]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("+ Add Cultural Program", "+ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ") })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--bg-surface)] p-4 rounded-2xl border border-[var(--border-card)] shadow-2xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedCategoryFilter("all"),
						className: `px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${selectedCategoryFilter === "all" ? "bg-red-600 text-white shadow-2xs" : "bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
						children: [
							tr("All Programs", "ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳು"),
							" (",
							mergedPrograms.length,
							")"
						]
					}), PROGRAM_CATEGORIES.map((cat) => {
						const count = mergedPrograms.filter((p) => p.category === cat).length;
						if (count === 0) return null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedCategoryFilter(cat),
							className: `px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${selectedCategoryFilter === cat ? "bg-red-600 text-white font-bold shadow-2xs" : "bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`,
							children: [
								cat.split(" / ")[0],
								" (",
								count,
								")"
							]
						}, cat);
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [mergedPrograms.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleClearAllPrograms,
						className: "px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/25 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Clear All", "ಎಲ್ಲಾ ಅಳಿಸಿ") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleOpenAddProgramModal,
						className: "px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-2xs shrink-0 cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Add Program", "ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ") })]
					})]
				})]
			}),
			filteredPrograms.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-10 bg-[var(--bg-surface)] rounded-3xl border border-dashed border-[var(--border-default)] text-center space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-600 flex items-center justify-center mx-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-6 h-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1 max-w-md mx-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold text-[var(--text-primary)]",
							children: tr("No Cultural Programs Added Yet", "ಇನ್ನೂ ಯಾವುದೇ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[var(--text-muted)] leading-relaxed",
							children: tr("Members and admins can add cultural programs, stage performances, bhajans, drama, or games according to your festival schedule.", "ಮಂಡಳಿಯ ಸದಸ್ಯರು ಮತ್ತು ಆಡಳಿತಗಾರರು ತಮ್ಮ ಕಾರ್ಯಕ್ರಮದ ವೇಳಾಪಟ್ಟಿಯಂತೆ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಸೇರಿಸಲು ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ.")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleOpenAddProgramModal,
						className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("+ Add First Cultural Program", "+ ಮೊದಲ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ") })]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: filteredPrograms.map((program) => {
					const programRegs = mergedRegistrations.filter((r) => r.eventId === program.id);
					const cleanPhone = (program.coordinatorPhone || "").replace(/\D/g, "");
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-card)] shadow-2xs flex flex-col justify-between space-y-4 hover:border-amber-400 transition",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2.5 py-0.5 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[11px] font-bold",
											children: program.category.split(" / ")[0]
										}), program.ageGroup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-lg bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] text-[11px] font-semibold",
											children: program.ageGroup
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 shrink-0 flex-wrap justify-end",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleQuickRemindProgram(program),
												className: "px-2 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 hover:bg-amber-200 text-[11px] font-bold flex items-center gap-1 transition cursor-pointer",
												title: "Set device reminder",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-3 h-3 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Remind", "ಜ್ಞಾಪನೆ") })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleShareProgramOnWhatsApp(program),
												className: "p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition cursor-pointer",
												title: "Share program on WhatsApp",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleOpenEditProgramModal(program),
												className: "px-2 py-1 rounded-lg bg-[var(--bg-surface-muted)] hover:bg-amber-500/20 text-[var(--text-secondary)] hover:text-amber-600 text-[11px] font-bold flex items-center gap-1 transition cursor-pointer",
												title: "Edit cultural program",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Edit", "ಎಡಿಟ್") })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleDeleteProgram(program),
												className: "px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[11px] font-bold flex items-center gap-1 transition cursor-pointer",
												title: "Delete cultural program",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Delete", "ಅಳಿಸಿ") })]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-extrabold text-[var(--text-primary)] leading-snug",
									children: program.title
								}), program.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[var(--text-secondary)] mt-1 leading-relaxed whitespace-pre-line",
									children: program.description
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-[var(--text-secondary)]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-red-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: program.scheduleDay })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: program.scheduleTime })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "sm:col-span-2 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: program.venue })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-2xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[var(--text-muted)]",
												children: [tr("Coordinator:", "ಸಂಯೋಜಕರು:"), " "]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-[var(--text-primary)]",
												children: program.coordinatorName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[10px] text-[var(--text-muted)]",
												children: [
													tr("Added by", "ಸೇರಿಸಿದವರು"),
													": ",
													program.creatorName
												]
											})
										]
									}), cleanPhone.length >= 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `tel:${cleanPhone}`,
											className: "px-2.5 py-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs transition",
											title: "Call Coordinator",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Call", "ಕರೆ") })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `https://wa.me/${cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone}`,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs transition",
											title: "WhatsApp Coordinator",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WhatsApp" })]
										})]
									})]
								}),
								programRegs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] font-bold text-[var(--text-muted)] flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-red-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											tr("Performers / Participants", "ಭಾಗವಹಿಸುವವರು / ಸ್ಪರ್ಧಿಗಳು"),
											" (",
											programRegs.length,
											")"
										] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-1.5 max-h-44 overflow-y-auto pr-1",
										children: programRegs.map((reg) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-2.5 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-default)] flex items-center justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 flex-wrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-[var(--text-primary)]",
														children: reg.participantName
													}), reg.winnerRank && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-0.5 text-[10px] font-black text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/70 px-1.5 py-0.5 rounded border border-amber-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Medal, { className: "w-2.5 h-2.5 text-amber-600" }), reg.winnerRank]
													})]
												}), reg.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[10px] text-[var(--text-muted)] truncate",
													children: reg.notes
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: reg.winnerRank || "",
													onChange: (e) => handleSetWinner(reg.id, e.target.value || null),
													className: "text-[10px] p-1 rounded border border-[var(--border-default)] font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)]",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "",
															children: tr("Rank...", "ಬಹುಮಾನ...")
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "1st Place",
															children: "🥇 1st"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "2nd Place",
															children: "🥈 2nd"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "3rd Place",
															children: "🥉 3rd"
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleDeleteRegistration(reg.id),
													className: "px-2 py-1 rounded-lg bg-red-500/15 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white text-[10px] font-bold flex items-center gap-1 transition cursor-pointer",
													title: tr("Remove participant", "ತೆಗೆದುಹಾಕಿ"),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Delete", "ಅಳಿಸಿ") })]
												})]
											})]
										}, reg.id))
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2 border-t border-[var(--border-subtle)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => handleOpenRegistrationForProgram(program),
								className: "w-full py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("+ Add Performer / Participant", "+ ಕಲಾವಿದರು / ಸ್ಪರ್ಧಿಯ ಹೆಸರು ಸೇರಿಸಿ") })]
							})
						})]
					}, program.id);
				})
			}),
			showProgramModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-lg w-full p-5 sm:p-6 border border-[var(--border-default)] shadow-2xl space-y-4 my-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-[var(--border-subtle)] pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2 rounded-xl bg-red-600 text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-bold",
									children: editingProgram ? tr("Edit Cultural Program", "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ ತಿದ್ದುಪಡಿ ಮಾಡಿ") : tr("Add Cultural Program", "ಹೊಸ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-[var(--text-muted)]",
									children: tr("Members & Admins can schedule cultural events as per the Mandali program", "ಮಂಡಳಿಯ ಕಾರ್ಯಕ್ರಮದಂತೆ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮದ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ")
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowProgramModal(false),
								className: "p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						progError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700",
							children: progError
						}),
						progSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: progSuccess })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSaveProgramSubmit,
							noValidate: true,
							className: "space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold mb-1",
									children: tr("Cultural Program Name / Title", "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮದ ಹೆಸರು")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: progTitle,
									onChange: (e) => setProgTitle(e.target.value),
									placeholder: tr("e.g., Children Dance, Bhajan Sandhya, Village Drama, Rangoli...", "ಉದಾ: ಮಕ್ಕಳ ನೃತ್ಯ, ಭಜನಾ ಸಂಧ್ಯೆ, ಗ್ರಾಮೀಣ ನಾಟಕ, ರಂಗೋಲಿ..."),
									className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: tr("Category / Program Type", "ಕಾರ್ಯಕ್ರಮದ ವಿಭಾಗ")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: progCategory,
										onChange: (e) => setProgCategory(e.target.value),
										className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs font-semibold",
										children: PROGRAM_CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: cat,
											children: cat
										}, cat))
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: tr("Group / Eligibility", "ಯಾರಿಗಾಗಿ (ಗುಂಪು)")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: progAgeGroup,
										onChange: (e) => setProgAgeGroup(e.target.value),
										placeholder: tr("e.g., Open for All, Kids, Youth", "ಉದಾ: ಎಲ್ಲರಿಗೂ ಮುಕ್ತ, ಮಕ್ಕಳಿಗೆ, ಯುವಕರಿಗೆ"),
										className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: tr("Day / Date", "ದಿನ / ದಿನಾಂಕ")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: progDay,
										onChange: (e) => setProgDay(e.target.value),
										placeholder: tr("e.g., Day 1 (Ganesh Chaturthi) / Sep 7", "ಉದಾ: ದಿನ ೧ (ಗಣೇಶ ಚತುರ್ಥಿ)"),
										className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: tr("Program Time", "ಕಾರ್ಯಕ್ರಮದ ಸಮಯ")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: progTime,
										onChange: (e) => setProgTime(e.target.value),
										placeholder: tr("e.g., 7:00 PM - 9:30 PM", "ಉದಾ: ಸಂಜೆ 7:00 ಗಂಟೆಗೆ"),
										className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold mb-1",
									children: tr("Venue / Stage Location", "ಸ್ಥಳ / ವೇದಿಕೆ")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: progVenue,
									onChange: (e) => setProgVenue(e.target.value),
									placeholder: "Main Utsav Stage, H. Hosahalli",
									className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: tr("Coordinator Name", "ಸಂಯೋಜಕರ ಹೆಸರು")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: progCoordinatorName,
										onChange: (e) => setProgCoordinatorName(e.target.value),
										placeholder: tr("Coordinator full name", "ಸಂಯೋಜಕರ ಹೆಸರು"),
										className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: tr("Coordinator Phone (Call/WhatsApp)", "ಸಂಯೋಜಕರ ಫೋನ್ ಸಂಖ್ಯೆ")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "tel",
										value: progCoordinatorPhone,
										onChange: (e) => setProgCoordinatorPhone(e.target.value),
										placeholder: "10-digit mobile number",
										className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold mb-1",
									children: tr("Program Details / Notes / Schedule Info", "ಕಾರ್ಯಕ್ರಮದ ವಿವರಗಳು / ವಿಶೇಷ ಸೂಚನೆಗಳು")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: progDescription,
									onChange: (e) => setProgDescription(e.target.value),
									rows: 3,
									placeholder: tr("Add details about performers, rules, prizes, or stage requirements...", "ಕಾರ್ಯಕ್ರಮದ ವಿವರಗಳು, ನಿಯಮಗಳು ಅಥವಾ ಭಾಗವಹಿಸುವವರ ಮಾಹಿತಿ ಬರೆಯಿರಿ..."),
									className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 pt-2",
									children: [editingProgram ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleDeleteProgram(editingProgram),
										className: "px-3.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr("Delete Program", "ಅಳಿಸಿ") })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowProgramModal(false),
											className: "px-4 py-2 rounded-xl border border-[var(--border-default)] text-xs font-semibold cursor-pointer",
											children: tr("Cancel", "ರದ್ದುಮಾಡಿ")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "submit",
											disabled: isSavingProgram,
											onClick: () => handleSaveProgramSubmit(),
											className: "px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold shadow-xs cursor-pointer",
											children: isSavingProgram ? tr("Saving...", "ಉಳಿಸಲಾಗುತ್ತಿದೆ...") : editingProgram ? tr("Save Changes", "ಬದಲಾವಣೆ ಉಳಿಸಿ") : tr("Add Cultural Program", "ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ")
										})]
									})]
								})
							]
						})
					]
				})
			}),
			showRegisterModal && selectedProgramForReg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[var(--bg-surface)] text-[var(--text-primary)] rounded-3xl max-w-lg w-full p-5 sm:p-6 border border-[var(--border-default)] shadow-2xl space-y-4 my-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-[var(--border-subtle)] pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2 rounded-xl bg-amber-500 text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-bold",
									children: tr("Add Performer / Participant", "ಕಲಾವಿದರು / ಸ್ಪರ್ಧಿಯ ಹೆಸರು ಸೇರಿಸಿ")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-[var(--text-muted)] font-semibold",
									children: [
										selectedProgramForReg.title,
										" (",
										selectedProgramForReg.scheduleDay,
										")"
									]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setShowRegisterModal(false),
								className: "p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						regError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700",
							children: regError
						}),
						regSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: regSuccess })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleRegisterSubmit,
							noValidate: true,
							className: "space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: tr("Performer / Team Name", "ಕಲಾವಿದರು / ತಂಡದ ಹೆಸರು")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: participantName,
										onChange: (e) => setParticipantName(e.target.value),
										placeholder: tr("Enter full name or team name", "ಪೂರ್ಣ ಹೆಸರು ಅಥವಾ ತಂಡದ ಹೆಸರು"),
										className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: tr("Contact Mobile Number", "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "tel",
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										placeholder: "10-digit mobile number",
										className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: tr("Category / Group", "ವಯೋಮಿತಿ / ಗುಂಪು")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: ageGroup,
										onChange: (e) => setAgeGroup(e.target.value),
										placeholder: "Open / Kids / Youth",
										className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: tr("Street / Area", "ಬೀದಿ / ಸ್ಥಳ")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: villageStreet,
										onChange: (e) => setVillageStreet(e.target.value),
										placeholder: "H. Hosahalli",
										className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs font-bold mb-1",
									children: tr("Performance / Song / Team Details (Optional)", "ಪ್ರದರ್ಶನ / ಹಾಡು / ತಂಡದ ವಿವರ (ಐಚ್ಛಿಕ)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: notes,
									onChange: (e) => setNotes(e.target.value),
									placeholder: tr("e.g., Group of 5 dancers, Bhajan title...", "ಉದಾ: 5 ಜನರ ತಂಡ, ಹಾಡಿನ ಹೆಸರು..."),
									className: "w-full p-2.5 rounded-xl border border-[var(--border-default)] text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-end gap-2 pt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowRegisterModal(false),
										className: "px-4 py-2 rounded-xl border border-[var(--border-default)] text-xs font-semibold cursor-pointer",
										children: tr("Cancel", "ರದ್ದುಮಾಡಿ")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isRegistering,
										onClick: () => handleRegisterSubmit(),
										className: "px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold shadow-xs cursor-pointer",
										children: isRegistering ? tr("Saving...", "ಸೇರಿಸಲಾಗುತ್ತಿದೆ...") : tr("Add to Program", "ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಸೇರಿಸಿ")
									})]
								})
							]
						})
					]
				})
			})
		]
	});
};
//#endregion
//#region src/hooks/useNetworkStatus.ts
function useNetworkStatus() {
	const [isOnline, setIsOnline] = (0, import_react.useState)(() => {
		return typeof navigator !== "undefined" ? navigator.onLine : true;
	});
	const [offlineSince, setOfflineSince] = (0, import_react.useState)(null);
	const [lastCheckedAt, setLastCheckedAt] = (0, import_react.useState)(/* @__PURE__ */ new Date());
	const [isChecking, setIsChecking] = (0, import_react.useState)(false);
	const [cacheSummary, setCacheSummary] = (0, import_react.useState)(() => getOfflineCacheSummary());
	const refreshCacheSummary = (0, import_react.useCallback)(() => {
		setCacheSummary(getOfflineCacheSummary());
	}, []);
	const checkConnection = (0, import_react.useCallback)(async () => {
		setIsChecking(true);
		setLastCheckedAt(/* @__PURE__ */ new Date());
		try {
			const controller = new AbortController();
			const timeoutId = setTimeout(() => controller.abort(), 3500);
			const res = await fetch(`/favicon.svg?_ping=${Date.now()}`, {
				method: "HEAD",
				signal: controller.signal,
				cache: "no-store"
			});
			clearTimeout(timeoutId);
			const online = res.ok || res.type === "opaque" || res.status < 500;
			setIsOnline(online);
			if (online) setOfflineSince(null);
			else setOfflineSince((prev) => prev || /* @__PURE__ */ new Date());
			refreshCacheSummary();
			setIsChecking(false);
			return online;
		} catch {
			const online = typeof navigator !== "undefined" ? navigator.onLine : false;
			setIsOnline(online);
			if (!online) setOfflineSince((prev) => prev || /* @__PURE__ */ new Date());
			else setOfflineSince(null);
			refreshCacheSummary();
			setIsChecking(false);
			return online;
		}
	}, [refreshCacheSummary]);
	(0, import_react.useEffect)(() => {
		const handleOnline = () => {
			setIsOnline(true);
			setOfflineSince(null);
			setLastCheckedAt(/* @__PURE__ */ new Date());
			refreshCacheSummary();
		};
		const handleOffline = () => {
			setIsOnline(false);
			setOfflineSince(/* @__PURE__ */ new Date());
			setLastCheckedAt(/* @__PURE__ */ new Date());
			refreshCacheSummary();
		};
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		refreshCacheSummary();
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, [refreshCacheSummary]);
	return {
		isOnline,
		offlineSince,
		lastCheckedAt,
		isChecking,
		checkConnection,
		cacheSummary
	};
}
//#endregion
//#region src/App.tsx
/**
* @license
* SPDX-License-Identifier: Apache-2.0
*/
function MandaliAppContent() {
	const { currentUser, isAdmin } = useAuth();
	const { isOnline, offlineSince, checkConnection } = useNetworkStatus();
	const [offlineBannerDismissed, setOfflineBannerDismissed] = (0, import_react.useState)(false);
	const [liveBroadcast, setLiveBroadcast] = (0, import_react.useState)(null);
	const [urgentAlert, setUrgentAlert] = (0, import_react.useState)(null);
	const [lastUrgentAlert, setLastUrgentAlert] = (0, import_react.useState)(null);
	const triggerUrgentAlert = (data) => {
		setUrgentAlert(data);
		setLastUrgentAlert(data);
	};
	const [currentView, setCurrentView] = (0, import_react.useState)("home");
	const [showSplash, setShowSplash] = (0, import_react.useState)(() => {
		return !sessionStorage.getItem("gmm_splash_shown");
	});
	const [showEmergencyModal, setShowEmergencyModal] = (0, import_react.useState)(false);
	const [showJoinModal, setShowJoinModal] = (0, import_react.useState)(false);
	const [showAuthModal, setShowAuthModal] = (0, import_react.useState)(false);
	const [settings, setSettings] = (0, import_react.useState)(DEFAULT_APP_SETTINGS);
	const [members, setMembers] = (0, import_react.useState)([]);
	const [joinRequests, setJoinRequests] = (0, import_react.useState)([]);
	const [chatMessages, setChatMessages] = (0, import_react.useState)([]);
	const [discussions, setDiscussions] = (0, import_react.useState)([]);
	const [polls, setPolls] = (0, import_react.useState)([]);
	const [announcements, setAnnouncements] = (0, import_react.useState)([]);
	const [issues, setIssues] = (0, import_react.useState)([]);
	const [emergencies, setEmergencies] = (0, import_react.useState)([]);
	const [notifications, setNotifications] = (0, import_react.useState)([]);
	const [auditLogs, setAuditLogs] = (0, import_react.useState)([]);
	const [culturalPrograms, setCulturalPrograms] = (0, import_react.useState)([]);
	const [competitionRegistrations, setCompetitionRegistrations] = (0, import_react.useState)([]);
	const [reminders, setReminders] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (!isOnline) setOfflineBannerDismissed(false);
	}, [isOnline]);
	(0, import_react.useEffect)(() => {
		const cached = loadCriticalDataFromCache();
		if (cached) {
			if (cached.settings) setSettings(cached.settings);
			if (cached.members && cached.members.length > 0) setMembers(cached.members);
			if (cached.announcements && cached.announcements.length > 0) setAnnouncements(cached.announcements);
			if (cached.emergencies && cached.emergencies.length > 0) setEmergencies(cached.emergencies);
			if (cached.polls && cached.polls.length > 0) setPolls(cached.polls);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (settings) saveCriticalDataToCache({ settings });
	}, [settings]);
	(0, import_react.useEffect)(() => {
		if (members.length > 0) saveCriticalDataToCache({ members });
	}, [members]);
	(0, import_react.useEffect)(() => {
		if (announcements.length > 0) saveCriticalDataToCache({ announcements });
	}, [announcements]);
	(0, import_react.useEffect)(() => {
		if (emergencies.length > 0) saveCriticalDataToCache({ emergencies });
	}, [emergencies]);
	(0, import_react.useEffect)(() => {
		if (polls.length > 0) saveCriticalDataToCache({ polls });
	}, [polls]);
	(0, import_react.useEffect)(() => {
		testFirestoreConnection();
	}, []);
	(0, import_react.useEffect)(() => {
		const unsubSettings = subscribeSettings(setSettings);
		const unsubProfiles = subscribeProfiles(setMembers);
		const unsubAnnouncements = subscribeAnnouncements(setAnnouncements);
		const unsubChat = subscribeChatMessages(setChatMessages);
		const unsubDiscussions = subscribeDiscussions(setDiscussions);
		const unsubPolls = subscribePolls(setPolls);
		const unsubIssues = subscribeIssues(setIssues);
		const unsubEmergencies = subscribeEmergencies(setEmergencies);
		const unsubCultural = subscribeCulturalPrograms(setCulturalPrograms);
		const unsubCompetitions = subscribeCompetitionRegistrations(setCompetitionRegistrations);
		const unsubReminders = subscribeReminders(setReminders);
		return () => {
			unsubSettings();
			unsubProfiles();
			unsubAnnouncements();
			unsubChat();
			unsubDiscussions();
			unsubPolls();
			unsubIssues();
			unsubEmergencies();
			unsubCultural();
			unsubCompetitions();
			unsubReminders();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const unsubRequests = subscribeJoinRequests(setJoinRequests);
		const unsubAudit = subscribeAdminActions(setAuditLogs);
		return () => {
			unsubRequests();
			unsubAudit();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const unsubNotifs = subscribeNotifications(currentUser?.uid || "public", isAdmin, setNotifications);
		return () => unsubNotifs();
	}, [currentUser?.uid, isAdmin]);
	(0, import_react.useEffect)(() => {
		if (polls.length === 0 && announcements.length === 0) return;
		checkAndSendAutomatedReminders(polls, announcements, { suppressDeviceAlert: true }).catch(() => {});
		const reminderInterval = setInterval(() => {
			checkAndSendAutomatedReminders(polls, announcements).catch(() => {});
		}, 6e4);
		return () => clearInterval(reminderInterval);
	}, [polls, announcements]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		if ("serviceWorker" in navigator) navigator.serviceWorker.register("/firebase-messaging-sw.js").catch(() => {});
		const enableDevicePanelOnFirstTap = () => {
			if ("Notification" in window && Notification.permission === "default") Notification.requestPermission().catch(() => {});
			window.removeEventListener("click", enableDevicePanelOnFirstTap);
		};
		window.addEventListener("click", enableDevicePanelOnFirstTap, { once: true });
		return () => window.removeEventListener("click", enableDevicePanelOnFirstTap);
	}, []);
	(0, import_react.useEffect)(() => {
		const unsub = subscribeToPushBroadcasts((payload) => {
			setLiveBroadcast(payload);
			triggerUrgentAlert({
				id: payload.id || `fcm_${Date.now()}`,
				title: payload.title,
				body: payload.body,
				priority: payload.priority,
				topic: payload.topic,
				senderName: payload.senderName,
				sentAt: payload.sentAt,
				link: payload.link
			});
		});
		return () => unsub();
	}, []);
	(0, import_react.useEffect)(() => {
		if (currentUser?.uid && localStorage.getItem("gmm_notifications_enabled") === "true") registerPushNotifications(currentUser.uid, currentUser.fullName).catch(() => {});
	}, [currentUser?.uid, currentUser?.fullName]);
	const handleDismissSplash = () => {
		sessionStorage.setItem("gmm_splash_shown", "true");
		setShowSplash(false);
	};
	const unreadNotificationsCount = notifications.filter((n) => !n.isRead).length;
	const activeEmergency = emergencies.find((e) => e.isActive);
	const hasActiveAlert = !!urgentAlert || !!lastUrgentAlert || !!activeEmergency || !!liveBroadcast;
	const handleOpenActiveAlert = () => {
		if (lastUrgentAlert) setUrgentAlert(lastUrgentAlert);
		else if (activeEmergency) triggerUrgentAlert({
			id: activeEmergency.id,
			title: `EMERGENCY ALERT: ${activeEmergency.category.toUpperCase()}`,
			body: activeEmergency.description,
			priority: "urgent",
			category: activeEmergency.category,
			isEmergency: true,
			senderName: activeEmergency.reporterName,
			senderPhone: activeEmergency.reporterPhone,
			sentAt: activeEmergency.createdAt,
			photoUrl: activeEmergency.photoUrl,
			link: "home"
		});
		else if (liveBroadcast) triggerUrgentAlert({
			id: liveBroadcast.id || `fcm_${Date.now()}`,
			title: liveBroadcast.title,
			body: liveBroadcast.body,
			priority: liveBroadcast.priority,
			topic: liveBroadcast.topic,
			senderName: liveBroadcast.senderName,
			sentAt: liveBroadcast.sentAt,
			link: liveBroadcast.link
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full h-full overflow-hidden flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased selection:bg-amber-200 dark:selection:bg-amber-800 selection:text-amber-900 dark:selection:text-amber-100 font-sans transition-colors duration-250",
		children: [
			showSplash && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplashScreen, {
				onDismiss: handleDismissSplash,
				logoUrl: settings.logoUrl
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencyBanner, {
				emergencies,
				onOpenOverlay: (emergency) => {
					triggerUrgentAlert({
						id: emergency.id,
						title: `EMERGENCY ALERT: ${emergency.category.toUpperCase()}`,
						body: emergency.description,
						priority: "urgent",
						category: emergency.category,
						isEmergency: true,
						senderName: emergency.reporterName,
						senderPhone: emergency.reporterPhone,
						sentAt: emergency.createdAt,
						photoUrl: emergency.photoUrl,
						link: "home"
					});
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {
				currentView,
				onNavigate: setCurrentView,
				unreadCount: unreadNotificationsCount,
				onOpenEmergency: () => setShowEmergencyModal(true),
				onOpenAuth: () => setShowAuthModal(true),
				logoUrl: settings.logoUrl,
				isOnline,
				offlineSince,
				onCheckConnection: checkConnection,
				hasUrgentAlert: hasActiveAlert,
				onOpenUrgentAlert: handleOpenActiveAlert
			}),
			liveBroadcast && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white px-4 py-2.5 text-xs shadow-md flex items-center justify-between gap-3 animate-in slide-in-from-top-2 sticky top-0 z-40",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: () => {
						triggerUrgentAlert({
							id: liveBroadcast.id || `fcm_${Date.now()}`,
							title: liveBroadcast.title,
							body: liveBroadcast.body,
							priority: liveBroadcast.priority,
							topic: liveBroadcast.topic,
							senderName: liveBroadcast.senderName,
							sentAt: liveBroadcast.sentAt,
							link: liveBroadcast.link
						});
					},
					className: "flex items-center gap-2.5 min-w-0 cursor-pointer hover:opacity-95",
					title: "Click to view full Urgent Alert Overlay",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "w-4 h-4 text-white animate-bounce" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 flex-wrap",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-extrabold uppercase tracking-wider text-[9px] bg-white/20 px-1.5 py-0.5 rounded",
									children: "FCM Push Broadcast"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] opacity-80 truncate",
									children: ["from ", liveBroadcast.senderName]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold truncate text-xs sm:text-sm",
								children: liveBroadcast.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] opacity-90 truncate max-w-md",
								children: liveBroadcast.body
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							triggerUrgentAlert({
								id: liveBroadcast.id || `fcm_${Date.now()}`,
								title: liveBroadcast.title,
								body: liveBroadcast.body,
								priority: liveBroadcast.priority,
								topic: liveBroadcast.topic,
								senderName: liveBroadcast.senderName,
								sentAt: liveBroadcast.sentAt,
								link: liveBroadcast.link
							});
						},
						className: "px-3 py-1 rounded-lg bg-white text-red-700 hover:bg-white/90 text-xs font-bold transition shadow-xs cursor-pointer",
						children: "Alert Overlay"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setLiveBroadcast(null),
						className: "text-white/80 hover:text-white p-1 rounded hover:bg-white/10",
						title: "Dismiss broadcast",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				})]
			}),
			!isOnline && !offlineBannerDismissed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 text-white px-4 py-2.5 text-xs font-semibold shadow-xs flex items-center justify-between gap-3 animate-in fade-in sticky top-0 z-30",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-4 h-4 text-amber-200 shrink-0 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "truncate",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Device Offline:" }), " You are viewing locally cached emergency contacts, announcements, and member directories for H. Hosahalli."]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => checkConnection(),
						className: "px-2.5 py-1 rounded-lg bg-black/25 hover:bg-black/35 text-amber-100 text-[11px] font-bold transition flex items-center gap-1 shadow-2xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Retry" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setOfflineBannerDismissed(true),
						className: "text-amber-200 hover:text-white text-xs font-bold px-1.5 py-0.5 rounded hover:bg-black/20",
						title: "Dismiss banner",
						children: "✕"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1 w-full overflow-y-auto overflow-x-hidden overscroll-y-contain view-scroll-container max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ErrorBoundary, {
					viewName: currentView.toUpperCase(),
					showHomeButton: currentView !== "home",
					onNavigateHome: () => setCurrentView("home"),
					children: [
						currentView === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeView, {
							settings,
							members,
							announcements,
							emergencies,
							polls,
							issues,
							onNavigate: setCurrentView,
							onOpenJoin: () => setShowJoinModal(true),
							onOpenEmergency: () => setShowEmergencyModal(true),
							onOpenAuth: () => setShowAuthModal(true)
						}),
						currentView === "members" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MembersView, {
							members,
							joinRequests,
							polls,
							issues,
							announcements,
							onNavigate: setCurrentView,
							onOpenJoin: () => setShowJoinModal(true),
							onOpenAuth: () => setShowAuthModal(true)
						}),
						currentView === "chat" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatView, {
							messages: chatMessages,
							polls,
							members,
							onOpenAuth: () => setShowAuthModal(true),
							onNavigate: setCurrentView
						}),
						currentView === "discussions" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiscussionsView, {
							discussions,
							polls,
							onOpenAuth: () => setShowAuthModal(true),
							onNavigate: setCurrentView
						}),
						currentView === "announcements" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnnouncementsView, {
							announcements,
							onOpenAuth: () => setShowAuthModal(true),
							onNavigate: setCurrentView,
							onOpenUrgentAlert: triggerUrgentAlert
						}),
						currentView === "issues" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IssuesView, {
							issues,
							onOpenAuth: () => setShowAuthModal(true)
						}),
						currentView === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileView, {
							onOpenAuth: () => setShowAuthModal(true),
							onOpenJoin: () => setShowJoinModal(true),
							onNavigate: setCurrentView
						}),
						currentView === "notifications" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationsView, {
							notifications,
							reminders,
							polls,
							announcements,
							onNavigate: setCurrentView,
							onOpenAuth: () => setShowAuthModal(true)
						}),
						currentView === "drive" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DriveView, {
							onOpenAuth: () => setShowAuthModal(true),
							onNavigate: setCurrentView
						}),
						currentView === "cultural" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CulturalAartiView, {
							programs: culturalPrograms,
							registrations: competitionRegistrations,
							onOpenAuth: () => setShowAuthModal(true)
						}),
						currentView === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboardView, {
							settings,
							members,
							joinRequests,
							issues,
							emergencies,
							polls,
							announcements,
							auditLogs,
							onOpenEmergency: () => setShowEmergencyModal(true),
							onNavigate: setCurrentView
						})
					]
				}, currentView)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceNotificationPopup, {
				announcements,
				members,
				joinRequests,
				polls,
				culturalPrograms,
				chatMessages,
				reminders,
				currentUserId: currentUser?.uid,
				onNavigate: setCurrentView
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {
				currentView,
				onNavigate: setCurrentView,
				unreadCount: unreadNotificationsCount
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
				compact: true,
				viewName: "Emergency Alert",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencyModal, {
					isOpen: showEmergencyModal,
					onClose: () => setShowEmergencyModal(false),
					onSuccess: () => setCurrentView("home")
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
				compact: true,
				viewName: "Join Mandali",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JoinModal, {
					isOpen: showJoinModal,
					onClose: () => setShowJoinModal(false),
					onSuccess: () => setCurrentView("members")
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
				compact: true,
				viewName: "Member Authentication",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthModal, {
					isOpen: showAuthModal,
					onClose: () => setShowAuthModal(false)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgentAlertOverlay, {
				alert: urgentAlert,
				onDismiss: () => setUrgentAlert(null),
				onNavigate: (view) => {
					setCurrentView(view);
					setUrgentAlert(null);
				},
				onCallPhone: (phone) => {
					window.location.href = `tel:${phone}`;
				}
			})
		]
	});
}
function App() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, {
		fullPage: true,
		viewName: "GMM Root",
		fallbackTitle: "Ganesh Mitra Mandali Portal Recovery",
		fallbackDescription: "An unexpected startup or rendering state occurred. Devotees and members can reload the application to restore services.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MandaliAppContent, {}) }) }) })
	});
}
//#endregion
//#region src/main.tsx
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}));
//#endregion
