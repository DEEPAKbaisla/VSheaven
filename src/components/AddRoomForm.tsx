"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { addRoom } from "@/app/(admin)/admin/room-actions";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Loader2, Upload, X, Camera, ImageIcon, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const DEFAULT_PRICING = {
  AC: {
    dayBasePrice: 1200,
    dayExtraHourPrice: 100,
    nightBasePrice: 1800,
    nightExtraHourPrice: 100,
  },
  NON_AC: {
    dayBasePrice: 800,
    dayExtraHourPrice: 50,
    nightBasePrice: 1400,
    nightExtraHourPrice: 50,
  },
};

export function AddRoomForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [roomType, setRoomType] = useState<"AC" | "NON_AC">("AC");
  const [dayBasePrice, setDayBasePrice] = useState(DEFAULT_PRICING.AC.dayBasePrice);
  const [dayExtraHourPrice, setDayExtraHourPrice] = useState(DEFAULT_PRICING.AC.dayExtraHourPrice);
  const [nightBasePrice, setNightBasePrice] = useState(DEFAULT_PRICING.AC.nightBasePrice);
  const [nightExtraHourPrice, setNightExtraHourPrice] = useState(DEFAULT_PRICING.AC.nightExtraHourPrice);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraFacing, setCameraFacing] = useState<"environment" | "user">("environment");
  const videoRef = useRef<HTMLVideoElement>(null);
  const router = useRouter();

  const handleRoomTypeChange = (value: "AC" | "NON_AC") => {
    setRoomType(value);
    setDayBasePrice(DEFAULT_PRICING[value].dayBasePrice);
    setDayExtraHourPrice(DEFAULT_PRICING[value].dayExtraHourPrice);
    setNightBasePrice(DEFAULT_PRICING[value].nightBasePrice);
    setNightExtraHourPrice(DEFAULT_PRICING[value].nightExtraHourPrice);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newFiles = [...selectedFiles, ...files];
      setSelectedFiles(newFiles);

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

      e.target.value = "";
    }
  };

  const removeImage = (index: number) => {
    const newPreviews = previews.filter((_, i) => i !== index);
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setPreviews(newPreviews);
    setSelectedFiles(newFiles);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: cameraFacing },
      });
      setCameraStream(stream);
      setIsCameraOpen(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      toast.error("Camera access denied. Please allow camera permission.");
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      setCameraStream(null);
    }
    setIsCameraOpen(false);
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !cameraStream) return;

    const canvas = document.createElement("canvas");
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], `photo-${Date.now()}.jpg`, { type: "image/jpeg" });
      const newFiles = [...selectedFiles, file];
      setSelectedFiles(newFiles);

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviews((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    }, "image/jpeg", 0.9);
  };

  const switchCamera = () => {
    setCameraFacing((prev) => (prev === "environment" ? "user" : "environment"));
    stopCamera();
    setTimeout(startCamera, 100);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <Card className="w-full max-w-3xl bg-base-900 border-white/5">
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

          const formData = new FormData(e.currentTarget);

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
          formData.append("roomType", roomType);
          formData.append("dayBasePrice", dayBasePrice.toString());
          formData.append("dayExtraHourPrice", dayExtraHourPrice.toString());
          formData.append("nightBasePrice", nightBasePrice.toString());
          formData.append("nightExtraHourPrice", nightExtraHourPrice.toString());

          console.log("FormData prepared with", selectedFiles.length, "files");

          try {
            const result = await addRoom(formData);
            if (result?.error) {
              setError(result.error);
            } else {
              setPreviews([]);
              setSelectedFiles([]);
              const form = document.getElementById(
                "add-room-form",
              ) as HTMLFormElement;
              if (form) {
                form.reset();
              }
              setRoomType("AC");
              setDayBasePrice(DEFAULT_PRICING.AC.dayBasePrice);
              setDayExtraHourPrice(DEFAULT_PRICING.AC.dayExtraHourPrice);
              setNightBasePrice(DEFAULT_PRICING.AC.nightBasePrice);
              setNightExtraHourPrice(DEFAULT_PRICING.AC.nightExtraHourPrice);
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
          
          <div className="space-y-2">
            <Label htmlFor="roomType" className="text-white/80">
              Room Type
            </Label>
            <Select
              value={roomType}
              onValueChange={handleRoomTypeChange as (value: string) => void}
            >
              <SelectTrigger className="bg-white/5 border-white/10 text-white">
                <SelectValue placeholder="Select room type" />
              </SelectTrigger>
              <SelectContent className="bg-base-900 border-white/10">
                <SelectItem value="AC">AC Room</SelectItem>
                <SelectItem value="NON_AC">Non-AC Room</SelectItem>
              </SelectContent>
            </Select>
          </div>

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
              <Label htmlFor="description" className="text-white/80">
                Description
              </Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe the room features..."
                required
                className="bg-white/5 border-white/10 text-white min-h-[100px] resize-none"
              />
            </div>
          </div>

          <div className="border-t border-white/5 pt-6">
            <h3 className="text-lg font-medium text-white mb-4">Pricing Configuration</h3>
            <p className="text-white/40 text-sm mb-4">
              Day: 8 AM - 8 PM | Night: 8 PM - 8 AM
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dayBasePrice" className="text-white/80">
                  Day Base Price (₹)
                </Label>
                <Input
                  id="dayBasePrice"
                  name="dayBasePrice"
                  type="number"
                  value={dayBasePrice}
                  onChange={(e) => setDayBasePrice(Number(e.target.value))}
                  min="0"
                  step="1"
                  className="bg-white/5 border-white/10 text-white"
                />
                <p className="text-white/30 text-xs">For 6-8 hours</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dayExtraHourPrice" className="text-white/80">
                  Day Extra/Hr (₹)
                </Label>
                <Input
                  id="dayExtraHourPrice"
                  name="dayExtraHourPrice"
                  type="number"
                  value={dayExtraHourPrice}
                  onChange={(e) => setDayExtraHourPrice(Number(e.target.value))}
                  min="0"
                  step="1"
                  className="bg-white/5 border-white/10 text-white"
                />
                <p className="text-white/30 text-xs">Per extra hour</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="nightBasePrice" className="text-white/80">
                  Night Base Price (₹)
                </Label>
                <Input
                  id="nightBasePrice"
                  name="nightBasePrice"
                  type="number"
                  value={nightBasePrice}
                  onChange={(e) => setNightBasePrice(Number(e.target.value))}
                  min="0"
                  step="1"
                  className="bg-white/5 border-white/10 text-white"
                />
                <p className="text-white/30 text-xs">For 12 hours</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="nightExtraHourPrice" className="text-white/80">
                  Night Extra/Hr (₹)
                </Label>
                <Input
                  id="nightExtraHourPrice"
                  name="nightExtraHourPrice"
                  type="number"
                  value={nightExtraHourPrice}
                  onChange={(e) => setNightExtraHourPrice(Number(e.target.value))}
                  min="0"
                  step="1"
                  className="bg-white/5 border-white/10 text-white"
                />
                <p className="text-white/30 text-xs">Per extra hour</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium text-white">Room Images</h3>
            <p className="text-white/40 text-sm">
              Add photos by taking pictures directly or uploading from gallery
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                variant="outline"
                className="flex-1 gap-2 justify-center py-3"
                onClick={startCamera}
                disabled={isCameraOpen}>
                <Camera className="w-4 h-4" />
                <span>{isCameraOpen ? "Camera Active" : "Take Photo"}</span>
              </Button>

              <label className="flex-1 cursor-pointer">
                <Button type="button" variant="outline" className="w-full gap-2 justify-center py-3">
                  <ImageIcon className="w-4 h-4" />
                  <span>Upload from Gallery</span>
                </Button>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  capture="environment"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            {isCameraOpen && (
              <div className="relative rounded-lg overflow-hidden bg-black border border-white/10">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-64 md:h-80 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10 bg-white/10 hover:bg-white/20"
                      onClick={switchCamera}>
                      <Camera className="w-5 h-5 rotate-180" />
                    </Button>
                    <span className="text-white/60 text-sm">
                      {previews.length + selectedFiles.length} photo(s) captured
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-10 w-10 bg-white/10 hover:bg-white/20"
                      onClick={stopCamera}>
                      <X className="w-5 h-5" />
                    </Button>
                    <Button
                      type="button"
                      className="h-14 w-14 rounded-full bg-accent hover:bg-accent-dark text-white shadow-lg"
                      onClick={capturePhoto}>
                      <div className="w-6 h-6 rounded-full border-4 border-white/50" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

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

            {(previews.length === 0 && !isCameraOpen) && (
              <div className="relative h-48 w-full border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center overflow-hidden bg-white/5 hover:bg-white/10 transition cursor-pointer">
                <label
                  htmlFor="images"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white/40 cursor-pointer">
                  <Upload size={32} />
                  <span className="text-sm uppercase tracking-widest">
                    Click or Tap to Upload
                  </span>
                  <span className="text-xs text-white/30">
                    You can select multiple images
                  </span>
                </label>

                <input
                  id="images"
                  type="file"
                  accept="image/*"
                  multiple
                  capture="environment"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>
            )}
          </div>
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
