"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Trash2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";

interface UserActionsProps {
  user: {
    id: string;
    role: string;
  };
}

export function UserActions({ user }: UserActionsProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<string | null>(null);

  async function handleAction(action: "make-admin" | "remove-admin" | "delete") {
    setIsLoading(action);

    try {
      const res = await fetch(`/api/v1/admin/users/${user.id}`, {
        method: action === "delete" ? "DELETE" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });

      if (!res.ok) throw new Error("Failed");

      if (action === "delete") {
        router.push("/admin/users");
      } else {
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(null);
    }
  }

  return (
    <div className="flex gap-2">
      {user.role === "ADMIN" ? (
        <Button
          variant="outline"
          onClick={() => handleAction("remove-admin")}
          disabled={!!isLoading}
        >
          {isLoading === "remove-admin" && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          )}
          <Shield className="mr-2 h-4 w-4" />
          Убрать права админа
        </Button>
      ) : (
        <Button
          variant="outline"
          onClick={() => handleAction("make-admin")}
          disabled={!!isLoading}
        >
          {isLoading === "make-admin" && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          )}
          <Shield className="mr-2 h-4 w-4" />
          Сделать админом
        </Button>
      )}

      <Button
        variant="destructive"
        onClick={() => {
          if (confirm("Удалить пользователя? Это действие нельзя отменить.")) {
            handleAction("delete");
          }
        }}
        disabled={!!isLoading}
      >
        {isLoading === "delete" && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        )}
        <Trash2 className="mr-2 h-4 w-4" />
        Удалить
      </Button>
    </div>
  );
}
