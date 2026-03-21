"use client";

import { useState, useRef } from "react";
import { ImageUp, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface PaletteUploadZoneProps {
  imageSource: string | null;
  imageName: string | null;
  imageDimensions: { w: number; h: number } | null;
  isExtracting: boolean;
  onImageSelected: (file: File) => void;
  onUrlSubmit: (url: string) => void;
  onClear: () => void;
}

export function PaletteUploadZone({
  imageSource,
  imageName,
  imageDimensions,
  isExtracting,
  onImageSelected,
  onUrlSubmit,
  onClear,
}: PaletteUploadZoneProps) {
  const [url, setUrl] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      onImageSelected(file);
    }
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      onImageSelected(file);
    }
  }

  function handleUrlSubmit() {
    const trimmed = url.trim();
    if (trimmed) {
      onUrlSubmit(trimmed);
      setUrl("");
    }
  }

  return (
    <div className="space-y-4">
      {/* Dropzone / Preview */}
      <div className="relative">
        {imageSource ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border p-4">
            <img
              src={imageSource}
              alt={imageName ?? "Uploaded image"}
              className="max-h-[180px] w-full object-cover rounded-xl"
            />
            <div className="text-center">
              <p className="text-sm font-medium">{imageName}</p>
              {imageDimensions && (
                <p className="text-xs text-muted-foreground">
                  {imageDimensions.w} x {imageDimensions.h}
                </p>
              )}
              <button
                type="button"
                onClick={onClear}
                className="mt-1 text-xs text-primary underline underline-offset-2 hover:text-primary/80"
              >
                Change image
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-10 transition-colors ${
              isDragOver
                ? "border-solid border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            }`}
          >
            <ImageUp className="size-10 text-muted-foreground" />
            <p className="text-sm font-medium">Drop your image here</p>
            <p className="text-xs text-muted-foreground">or click to browse</p>
            <p className="text-xs text-muted-foreground">
              Supports JPG, PNG, WebP, GIF, SVG
            </p>
          </button>
        )}

        {/* Spinner overlay */}
        {isExtracting && (
          <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-background/70">
            <Loader2 className="size-8 animate-spin text-primary" />
          </div>
        )}
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* URL input */}
      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground">
          Or paste an image URL
        </Label>
        <div className="flex gap-2">
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleUrlSubmit();
            }}
          />
          <Button
            type="button"
            size="sm"
            onClick={handleUrlSubmit}
            disabled={!url.trim() || isExtracting}
          >
            Extract
          </Button>
        </div>
      </div>
    </div>
  );
}
