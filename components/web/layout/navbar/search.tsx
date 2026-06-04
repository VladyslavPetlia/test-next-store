"use client";

import Form from "next/form";
import { Field } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Skeleton } from "@/components/ui/skeleton";
import { SearchIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";

export default function Search(){
  const searchParams = useSearchParams();

  return (
    <Form action="/search" className="w-max-[550px] relative w-full lg:w-80 xl:w-full">
      <Field className="max-w-md">
        <InputGroup>
          <InputGroupInput 
            id="inline-start-input" 
            placeholder="Search..."
            key={searchParams?.get("q")}
            type="text"
            name="q"
            autoComplete="off"
            defaultValue={searchParams?.get("q") || ""} 
          />
          <InputGroupAddon align="inline-start">
            <SearchIcon className="text-muted-foreground" />
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </Form>
  );
}

export function SearchSkeleton(){
  return (
    <div className="flex w-fit items-center gap-4">
      <Skeleton className="h-4 max-w-sm" />
    </div>
  )
}