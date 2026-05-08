export default function Textarea() {
  return (
    <textarea
      name="item"
      placeholder='Type a grocery item (e.g. "ora", "ban", "chic")...'
      rows={2}
      className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 outline-none resize-none"
    />
  );
}