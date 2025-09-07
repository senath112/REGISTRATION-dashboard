'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import Image from 'next/image';
import { Wand2, Loader2, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { styleImageAction } from '@/app/actions';

const initialState = {
  message: null,
  styledPhotoDataUri: null,
};

function FormContent({
  originalImage,
  styledPhotoDataUri,
}: {
  originalImage: string | null;
  styledPhotoDataUri: string | null;
}) {
  const { pending } = useFormStatus();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed rounded-lg h-64 bg-background/50">
          {originalImage ? (
            <Image
              src={originalImage}
              alt="Original"
              width={256}
              height={256}
              className="object-contain max-h-full rounded-md"
              data-ai-hint="car"
            />
          ) : (
            <div className="text-center text-muted-foreground">
              <ImageIcon className="mx-auto h-12 w-12" />
              <p>Original Image</p>
            </div>
          )}
        </div>
        <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed rounded-lg h-64 bg-background/50">
          {pending ? (
            <div className="text-center text-primary">
              <Loader2 className="mx-auto h-12 w-12 animate-spin" />
              <p>Styling in progress...</p>
            </div>
          ) : styledPhotoDataUri ? (
            <Image
              src={styledPhotoDataUri}
              alt="Styled"
              width={256}
              height={256}
              className="object-contain max-h-full rounded-md"
              data-ai-hint="neon car"
            />
          ) : (
            <div className="text-center text-muted-foreground">
              <ImageIcon className="mx-auto h-12 w-12" />
              <p>Styled Image</p>
            </div>
          )}
        </div>
      </div>
      <Button
        type="submit"
        disabled={!originalImage || pending}
        className="w-full bg-accent text-accent-foreground hover:bg-accent/80 transition-all duration-300 hover:glow-accent"
      >
        {pending ? <Loader2 className="animate-spin mr-2" /> : <Wand2 className="mr-2" />}
        <span>{pending ? 'Styling...' : 'Style My Image'}</span>
      </Button>
    </div>
  );
}

export function StyleTool() {
  const [state, formAction] = useActionState(styleImageAction, initialState);
  const { toast } = useToast();
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setOriginalImage(e.target?.result as string);
        if (state.styledPhotoDataUri) {
          state.styledPhotoDataUri = null; // Reset styled image on new file
        }
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (state.message && !state.styledPhotoDataUri) {
      toast({
        variant: 'destructive',
        title: 'Styling Failed',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Card className="w-full bg-card/50 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-2xl">
          <Wand2 className="text-primary" />
          AI Image Styler
        </CardTitle>
        <CardDescription>
          Upload a profile picture or a photo of your RC car and apply a Neon/Synthwave look!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <input type="hidden" name="photoDataUri" value={originalImage || ''} />
          <div className="space-y-2">
            <Input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              name="imageFile"
              accept="image/png, image/jpeg, image/webp"
              className="file:text-primary-foreground file:font-semibold file:bg-primary file:rounded-md file:border-none file:px-3 file:py-1.5 file:mr-3 hover:file:bg-primary/80 transition-colors"
            />
          </div>
          <FormContent originalImage={originalImage} styledPhotoDataUri={state.styledPhotoDataUri} />
        </form>
      </CardContent>
    </Card>
  );
}
