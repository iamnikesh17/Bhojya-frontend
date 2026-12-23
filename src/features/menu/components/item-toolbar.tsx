"use client";

import { useState } from "react";
import { SearchIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebouncedCallback } from "@/hooks/use-debounced-callback";

import type { AvailabilityFilter } from "../hooks/use-menu-search-params";

type ItemToolbarProps = {
  query: string;
  onQueryChange: (query: string) => void;
  availability: AvailabilityFilter;
  onAvailabilityChange: (availability: AvailabilityFilter) => void;
};

export function ItemToolbar({
  query,
  onQueryChange,
  availability,
  onAvailabilityChange,
}: ItemToolbarProps) {
  /**
   * TWO values for search, on purpose:
   *   text  -> what's in the box, updates on every key (the input must feel instant)
   *   query -> what's in the URL, updates 300ms after typing stops (that's what fetches)
   */
  const [text, setText] = useState(query);
  const commitQuery = useDebouncedCallback(onQueryChange, 300);

  function handleChange(nextText: string) {
    setText(nextText); // now
    commitQuery(nextText); // later, once typing pauses
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <div className="relative flex-1">
        <SearchIcon
          className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          type="search"
          value={text}
          onChange={(event) => handleChange(event.target.value)}
          placeholder="Search items…"
          aria-label="Search items"
          className="pl-8"
        />
      </div>

      <Select
        value={availability}
        onValueChange={(value) =>
          onAvailabilityChange(value as AvailabilityFilter)
        }
      >
        <SelectTrigger className="sm:w-44" aria-label="Filter by availability">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All items</SelectItem>
          <SelectItem value="available">Available</SelectItem>
          <SelectItem value="unavailable">Unavailable</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
