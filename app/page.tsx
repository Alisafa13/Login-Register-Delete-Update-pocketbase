"use client";
type User = {
  name: string;
};
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  useEffect(() => {
    const fetchUser = async () => {
      const authData = localStorage.getItem("pocketbase_auth");
      if (authData) {
        const { token, record } = JSON.parse(authData);
        setUser(record);
      }
    };
    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("pocketbase_auth");
    setUser(null);
    router.push("/");
  };
  return (
    <div>
      {user ? (
        <div>
          {user.name}
          <Button onClick={handleLogout}>Logout</Button>
        </div>
      ) : (
        <div>User has not been login</div>
      )}
    </div>
  );
}
