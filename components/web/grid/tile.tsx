import clsx from "clsx";
import Image from "next/image";
import Label from "../label";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function GridTileImage({
  isInteractive = true,
  active,
  label,
  ...props
}: {
  isInteractive?: boolean;
  active?: boolean;
  label?: {
    title: string;
    amount: string;
    currencyCode: string;
    position?: "bottom" | "center";
  };
} & React.ComponentProps<typeof Image>) {
  return (
    <Card className={clsx(
        "group flex h-full w-full relative items-center justify-center overflow-hidden border bg-white dark:bg-black",
        {
          "hover:border-blue-600": isInteractive,
          "border-blue-600": active,
        }
      )}>
      {props.src ? (
        <Image
          loading="eager"
          className={clsx("relative h-full w-full object-contain", {
            "transition duration-300 ease-in-out group-hover:scale-105":
              isInteractive,
          })}
          {...props}
        />
      ) : null}
      <CardHeader>
        <CardDescription>
          {label ? (
            <Label
              title={label.title}
              amount={label.amount}
              currencyCode={label.currencyCode}
              position={label.position}
            />
          ) : null}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}