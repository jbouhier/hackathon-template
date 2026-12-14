import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl items-center p-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Project name</CardTitle>
          <CardDescription>One sentence: who it helps and what it does.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button>Start</Button>
        </CardContent>
      </Card>
    </main>
  );
}
