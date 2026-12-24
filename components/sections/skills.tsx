"use client";

import { creators, skills, type CreatorId, type Skill } from "@/config/skills";
import { playClickSound } from "@/lib/utils";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FileTextIcon,
} from "lucide-react";
import dynamic from "next/dynamic";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { ArrowUpRightIcon } from "../icons";
import BackHome from "../ui/back-home";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from "../ui/dialog";
import Enter from "../ui/enter";
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "../ui/menu";
import { Skeleton } from "../ui/skeleton";
import { Tabs, TabsList, TabsTab } from "../ui/tabs";

// Taller than the dialog can be, so the dialog opens at its full height and
// does not grow when the text arrives.
function FileSkeleton() {
  return (
    <div
      className="flex h-screen flex-col gap-2.5"
      aria-busy="true"
      aria-label="Loading SKILL.md"
    >
      {[38, 92, 97, 85, 93, 61, 0, 29, 95, 88, 73, 90, 54].map(
        (width, index) => (
          <Skeleton
            key={index}
            className="h-3.5"
            style={{ width: `${width}%` }}
          />
        ),
      )}
    </div>
  );
}

// the markdown renderer is only fetched when a skill is first opened
const SkillFile = dynamic(() => import("./skill-file"), {
  loading: () => <FileSkeleton />,
});

type View = "preview" | "code";

// The open skill lives in the address (?skill=name), so a refresh or a shared
// link reopens it. The address is read as an external store: nothing is open
// in the prerendered page, and the real value arrives after hydration.
const PARAM = "skill";
const CHANGED = "skill-param";

const subscribe = (notify: () => void) => {
  window.addEventListener("popstate", notify);
  window.addEventListener(CHANGED, notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener(CHANGED, notify);
  };
};
const readParam = () => new URLSearchParams(window.location.search).get(PARAM);
const writeParam = (name: string | null) => {
  const url = new URL(window.location.href);
  if (name) url.searchParams.set(PARAM, name);
  else url.searchParams.delete(PARAM);
  // replace, not push: stepping through skills should not fill the history
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGED));
};

type Filter = CreatorId | "all";

const creatorIds = Object.keys(creators) as CreatorId[];

export function Skills() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  // the cascade is for arriving on the page or switching creator; while typing
  // it would make every returning row fade back in
  const [cascade, setCascade] = useState(true);

  const q = query.trim().toLowerCase();
  const shown = skills.filter(
    (s) =>
      (filter === "all" || s.creator === filter) &&
      `${s.name} ${creators[s.creator].name} ${s.description}`
        .toLowerCase()
        .includes(q),
  );

  const param = useSyncExternalStore(subscribe, readParam, () => null);
  const current = skills.find((skill) => skill.name === param) ?? null;
  // the skill last shown, so the dialog keeps its content while it closes
  const [last, setLast] = useState<Skill | null>(null);
  const active = current ?? last;
  // SKILL.md text by address; false = could not be loaded
  const [files, setFiles] = useState<Record<string, string | false>>({});
  const [view, setView] = useState<View>("preview");

  const go = (skill: Skill | null) => {
    if (skill ?? current) setLast(skill ?? current);
    writeParam(skill?.name ?? null);
  };

  // previous and next follow the list as filtered, and wrap around
  const list = current && shown.includes(current) ? shown : skills;
  const index = current ? list.indexOf(current) : -1;
  const step = (by: number) => {
    if (index === -1) return;
    playClickSound();
    go(list[(index + by + list.length) % list.length]);
  };

  const show = (skill: Skill, event: MouseEvent) => {
    // leave cmd/ctrl/shift/middle clicks to the link, so "open in new tab" works
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    playClickSound();
    go(skill);
  };

  const file = current?.file;
  const requested = useRef(new Set<string>());
  const popup = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!file || requested.current.has(file)) return;
    requested.current.add(file);
    fetch(file)
      .then((response) =>
        response.ok ? response.text() : Promise.reject(response.status),
      )
      .then((text) => setFiles((all) => ({ ...all, [file]: text })))
      .catch(() => {
        requested.current.delete(file); // so opening it again retries
        setFiles((all) => ({ ...all, [file]: false }));
      });
  }, [file]);
  const text = active?.file ? files[active.file] : undefined;

  return (
    <main className="relative flex-1 p-4 font-inter">
      <Enter stagger={1}>
        <BackHome current="skills" />
      </Enter>

      <Enter stagger={2}>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          <h1 className="text-xl tracking-tight text-foreground">
            Skills
            <span className="ml-2 text-sm text-muted-foreground tabular-nums">
              {shown.length}
            </span>
          </h1>
          <div className="flex items-center gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setCascade(false);
                setQuery(e.target.value);
              }}
              placeholder="Search skills"
              aria-label="Search skills by name, creator or description"
              className="h-7 w-36 rounded-md border bg-white px-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:w-44 dark:border-input dark:bg-input/30"
            />
            <Menu>
              <MenuTrigger
                render={
                  <Button variant="outline" size="xs" onClick={playClickSound}>
                    {filter === "all" ? "All creators" : creators[filter].name}
                    <ChevronDownIcon className="size-3.5 opacity-60" />
                  </Button>
                }
              />
              <MenuPopup align="end">
                <MenuRadioGroup
                  value={filter}
                  onValueChange={(value) => {
                    playClickSound();
                    setCascade(true);
                    setFilter(value as Filter);
                  }}
                >
                  <MenuRadioItem
                    value="all"
                    className="font-inter"
                    closeOnClick
                  >
                    All creators
                  </MenuRadioItem>
                  {creatorIds.map((id) => (
                    <MenuRadioItem
                      key={id}
                      value={id}
                      className="font-inter"
                      closeOnClick
                    >
                      {creators[id].name}
                    </MenuRadioItem>
                  ))}
                </MenuRadioGroup>
              </MenuPopup>
            </Menu>
          </div>
        </div>
      </Enter>

      <Enter stagger={3} list>
        {/* keyed by filter so the cascade replays when the list changes */}
        <ul key={filter} className={cascade ? "enter-list mt-4" : "mt-4"}>
          {shown.map((skill) => (
            <li
              key={`${skill.creator}/${skill.name}`}
              className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-dashed py-2.5 sm:grid-cols-[1fr_7rem_15rem]"
            >
              <a
                href={skill.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => show(skill, event)}
                className="flex min-w-0 items-center gap-2.5 text-foreground transition-opacity hover:opacity-60"
              >
                <FileTextIcon className="size-4 shrink-0 text-muted-foreground/60" />
                <span className="truncate">{skill.name}</span>
              </a>
              <a
                href={creators[skill.creator].url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {creators[skill.creator].name}
              </a>
              <span className="col-span-2 pl-6.5 text-sm text-muted-foreground/70 sm:col-span-1 sm:pl-0 sm:text-right">
                {skill.description}
              </span>
            </li>
          ))}
          {shown.length === 0 && (
            <li className="py-6 text-sm text-muted-foreground">
              No skills match &ldquo;{query}&rdquo;.
            </li>
          )}
        </ul>
      </Enter>

      <Dialog
        open={current !== null}
        onOpenChange={(open) => {
          if (!open) go(null);
        }}
      >
        {active && (
          <DialogPopup
            ref={popup}
            // focus the dialog itself: the arrow keys work at once, and no
            // link inside it gets a focus ring just for being first
            initialFocus={popup}
            className="font-inter outline-none sm:max-w-2xl"
            // capture, so the arrows always move between skills and never get
            // taken by the Preview / Code tabs when one of them has focus
            onKeyDownCapture={(event) => {
              if (
                event.altKey ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey
              )
                return;
              const by =
                event.key === "ArrowRight"
                  ? 1
                  : event.key === "ArrowLeft"
                    ? -1
                    : 0;
              if (!by) return;
              event.preventDefault();
              event.stopPropagation();
              step(by);
            }}
          >
            <DialogHeader>
              <DialogTitle className="pe-8 font-normal text-lg tracking-tight">
                {active.name}
              </DialogTitle>
              <DialogDescription>
                {active.description}, by{" "}
                <a
                  href={creators[active.creator].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground transition-opacity hover:opacity-60"
                >
                  {creators[active.creator].name}
                </a>
              </DialogDescription>
              {typeof text === "string" && (
                <Tabs
                  value={view}
                  onValueChange={(value) => {
                    playClickSound();
                    setView(value as View);
                  }}
                  className="mt-1"
                >
                  <TabsList className="w-fit">
                    <TabsTab value="preview">Preview</TabsTab>
                    <TabsTab value="code">Code</TabsTab>
                  </TabsList>
                </Tabs>
              )}
            </DialogHeader>
            <DialogPanel key={active.name}>
              {typeof text === "string" && active.file ? (
                view === "preview" ? (
                  <SkillFile text={text} base={active.file} />
                ) : (
                  <pre className="whitespace-pre-wrap break-words [contain:inline-size] font-mono text-[13px] text-muted-foreground leading-relaxed">
                    {text}
                  </pre>
                )
              ) : active.file && text === undefined ? (
                <FileSkeleton />
              ) : (
                <p className="py-6 text-muted-foreground text-sm">
                  {active.file
                    ? "Could not load the skill file. Open the source to read it."
                    : "This skill has no single file to show here. Open the source to read it."}
                </p>
              )}
            </DialogPanel>
            <DialogFooter className="flex-row items-center justify-between sm:justify-between">
              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-8 px-0"
                  aria-label="Previous skill"
                  title="Previous (left arrow)"
                  onClick={() => step(-1)}
                >
                  <ChevronLeftIcon />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-8 px-0"
                  aria-label="Next skill"
                  title="Next (right arrow)"
                  onClick={() => step(1)}
                >
                  <ChevronRightIcon />
                </Button>
                {index !== -1 && (
                  <span className="ml-1.5 text-muted-foreground text-sm tabular-nums">
                    {index + 1} / {list.length}
                  </span>
                )}
              </div>
              <Button variant="outline" size="sm" asChild>
                <a href={active.href} target="_blank" rel="noopener noreferrer">
                  Open source
                  <ArrowUpRightIcon className="size-3" />
                </a>
              </Button>
            </DialogFooter>
          </DialogPopup>
        )}
      </Dialog>
    </main>
  );
}
