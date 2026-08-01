"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { addRoom } from "@/app/(admin)/admin/room-actions";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Loader2, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function AddRoomForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const router = useRouter();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newFiles = [...selectedFiles, ...files];
      setSelectedFiles(newFiles);

      // Create previews for all new files
      const newPreviews: string[] = [];
      let loadedCount = 0;

      files.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newPreviews.push(reader.result as string);
          loadedCount++;
          if (loadedCount === files.length) {
            setPreviews((prev) => [...prev, ...newPreviews]);
          }
        };
        reader.readAsDataURL(file);
      });

      // Clear the input so user can select more files if needed
      e.target.value = "";
    }
  };

  const removeImage = (index: number) => {
    const newPreviews = previews.filter((_, i) => i !== index);
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setPreviews(newPreviews);
    setSelectedFiles(newFiles);
  };

  return (
    <Card className="w-full max-w-2xl bg-base-900 border-white/5">
      <CardHeader>
        <CardTitle className="text-2xl font-playfair text-white">
          Add New Room
        </CardTitle>
      </CardHeader>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true);
          setError(null);

          if (selectedFiles.length === 0) {
            setError("Please select at least one image");
            setLoading(false);
            return;
          }

          // Create FormData from the form
          const formData = new FormData(e.currentTarget);

          // Append all selected files to the FormData
          selectedFiles.forEach((file, index) => {
            console.log(
              `Appending file ${index}:`,
              file.name,
              file.size,
              file.type,
            );
            formData.append(`image_${index}`, file);
          });
          formData.append("image_count", selectedFiles.length.toString());

          console.log("FormData prepared with", selectedFiles.length, "files");

          try {
            const result = await addRoom(formData);
            if (result?.error) {
              setError(result.error);
            } else {
              // Success
              setPreviews([]);
              setSelectedFiles([]);
              const form = document.getElementById(
                "add-room-form",
              ) as HTMLFormElement;
              if (form) {
                form.reset();
              }
              toast.success("Room added successfully!");
              router.push("/admin/rooms");
            }
          } catch (err) {
            console.error("Form submission error:", err);
            toast.error("Failed to submit form. Please try again.");
          } finally {
            setLoading(false);
          }
        }}
        id="add-room-form"
        encType="multipart/form-data">
        <CardContent className="space-y-6">
          {error && (
            <div className="bg-destructive/15 text-destructive text-sm p-4 rounded-md border border-destructive/20">
              {error}
            </div>
          )}
          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white/80">
                Room Name
              </Label>
              <Input
                id="name"
                name="name"
                placeholder="e.g. Royal Suite"
                required
                className="bg-white/5 border-white/10 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price" className="text-white/80">
                Price per Night (₹)
              </Label>
              <Input
                id="price"
                name="price"
                type="number"
                placeholder="e.g. 1500"
                required
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-white/80">
              Description
            </Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Describe the room features..."
              required
              className="bg-white/5 border-white/10 text-white min-h-[100px]"
            />
          </div>

          <div className="relative h-48 w-full border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center overflow-hidden bg-white/5 hover:bg-white/10 transition cursor-pointer">
            {/* Clickable Label Wrapper */}
            <label
              htmlFor="images"
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/40 cursor-pointer">
              {previews.length === 0 ? (
                <>
                  <Upload size={32} />
                  <span className="text-sm uppercase tracking-widest">
                    Click or Tap to Upload
                  </span>
                  <span className="text-xs text-white/30">
                    You can select multiple images
                  </span>
                </>
              ) : (
                <span className="text-sm text-white/60">
                  {previews.length} image{previews.length > 1 ? "s" : ""}{" "}
                  selected
                </span>
              )}
            </label>

            {/* Hidden File Input */}
            <input
              id="images"
              type="file"
              accept="image/*"
              multiple
              capture="environment" // 👈 opens camera directly on mobile
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
          {previews.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {previews.map((preview, index) => (
                <div key={index} className="relative group">
                  <div className="relative h-32 w-full rounded-lg overflow-hidden border border-white/10">
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full bg-accent hover:bg-accent-dark text-white font-inter tracking-[0.2em] uppercase py-6"
            disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Add Room"
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
