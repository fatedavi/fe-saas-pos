import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import Brand from "@/components/ui/Brand";
import Icon from "@/components/ui/Icon";
import { useAuth } from "@/features/auth/context/AuthContext";
import { ROLE_LABELS } from "@/config/roles";

function ItemLink({ item, onNavigate }) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        `flex items-center gap-space-sm rounded-lg px-space-md py-space-sm transition-colors ${
          isActive
            ? "bg-primary-container font-bold text-on-primary-container"
            : "text-inverse-on-surface hover:bg-inverse-surface"
        }`
      }
    >
      <Icon name={item.icon} className="text-[18px]" />
      <span className="text-label-md">{item.label}</span>
    </NavLink>
  );
}

function Group({ group, onNavigate }) {
  const location = useLocation();
  const active = group.children?.some((child) =>
    location.pathname.startsWith(child.to),
  );
  const [open, setOpen] = useState(active);
  const show = open || active;

  return (
    <div className="flex flex-col gap-space-xs pt-space-xs">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-space-sm rounded-lg px-space-md py-space-xs text-label-sm uppercase tracking-wide transition-colors ${
          active
            ? "text-primary-fixed-dim"
            : "text-outline-variant hover:bg-inverse-surface hover:text-inverse-on-surface"
        }`}
      >
        <Icon name={group.icon} className="text-[16px]" />
        <span className="flex-1 text-left">{group.label}</span>
        <Icon
          name={show ? "expand_less" : "expand_more"}
          className="text-[16px]"
        />
      </button>
      {show && (
        <div className="flex flex-col gap-space-xs pl-space-lg">
          {group.children.map((child) => (
            <NavLink
              key={child.to}
              to={child.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center rounded-lg px-space-md py-space-xs text-body-sm transition-colors ${
                  isActive
                    ? "bg-primary-container/15 font-semibold text-primary-fixed-dim"
                    : "text-inverse-on-surface hover:bg-inverse-surface"
                }`
              }
            >
              {child.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SidebarLayout({
  nav,
  areaLabel = "Admin",
  brandSubtitle = "Backoffice Portal",
  showOutlet = true,
}) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const current = nav
    .flatMap((item) => (item.children ? item.children : [item]))
    .find((item) => {
      if (item.end) return location.pathname === item.to;
      return (
        location.pathname === item.to ||
        location.pathname.startsWith(item.to + "/")
      );
    });
  const currentLabel = current?.label || "Dashboard";

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-on-background/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col justify-between bg-on-background shadow-soft transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-full flex-col overflow-hidden">
          <div className="flex h-16 items-center gap-space-sm border-b border-surface-container-high/10 px-space-lg">
            <Brand subtitle={brandSubtitle} invert />
          </div>

          <div className="flex-1 overflow-y-auto px-space-sm py-space-xs no-scrollbar">
            <nav className="flex flex-col gap-space-xs">
              {nav.map((item) =>
                item.children ? (
                  <Group
                    key={item.label}
                    group={item}
                    onNavigate={() => setMobileOpen(false)}
                  />
                ) : (
                  <ItemLink
                    key={item.to}
                    item={item}
                    onNavigate={() => setMobileOpen(false)}
                  />
                ),
              )}
            </nav>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-space-sm border-t border-surface-container-high/10 bg-inverse-surface/40 p-space-md">
            <div className="flex min-w-0 items-center gap-space-sm">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
                <Icon name="person" className="text-[18px]" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-title-md leading-tight text-inverse-on-surface">
                  {user?.name || "Ahmad Fauzi"}
                </span>
                <span className="truncate text-label-sm text-outline-variant">
                  {ROLE_LABELS[user?.role] || "Super Admin"}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="flex shrink-0 items-center justify-center rounded-lg p-1 text-outline-variant transition-colors hover:bg-inverse-surface hover:text-inverse-on-surface"
              title="Logout"
            >
              <Icon name="logout" className="text-[20px]" />
            </button>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between bg-surface/80 px-margin shadow-soft backdrop-blur-xl lg:left-64 lg:px-margin-desktop">
          <div className="flex items-center gap-space-sm">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="mr-1 flex h-9 w-9 items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container-high lg:hidden"
              aria-label="Buka menu"
            >
              <Icon name="menu" className="text-[20px]" />
            </button>
            <span className="text-body-sm text-on-surface-variant">
              {areaLabel}
            </span>
            <Icon
              name="chevron_right"
              className="text-[14px] text-outline-variant"
            />
            <span className="text-label-md text-on-surface">
              {currentLabel}
            </span>
          </div>

          {/* <div className="flex items-center gap-space-md sm:gap-space-lg">
            {showOutlet && (
              <div className="hidden items-center gap-space-sm rounded-lg bg-surface-container-low px-space-md py-space-xs md:flex">
                <Icon name="store" className="text-[18px] text-secondary" />
                <span className="text-label-sm font-bold text-on-surface-variant">Outlet:</span>
                <button type="button" className="flex items-center gap-space-xs text-title-md text-on-surface transition-colors hover:text-primary">
                  <span>Kopi Ruang Tenang - Senopati</span>
                  <Icon name="arrow_drop_down" className="text-[16px]" />
                </button>
              </div>
            )}
            <div className="flex items-center gap-space-sm">
              <button type="button" className="flex h-8 w-8 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface">
                <Icon name="notifications" className="text-[20px]" />
              </button>
              <button type="button" className="hidden h-8 w-8 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface sm:flex">
                <Icon name="help" className="text-[20px]" />
              </button>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                <Icon name="person" className="text-[18px] text-on-primary" />
              </div>
            </div>
          </div> */}
        </header>

        <main className="w-full bg-surface px-margin pb-margin-desktop pt-16 md:px-margin-desktop">
          <div className="flex w-full flex-col gap-space-xl py-space-xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
