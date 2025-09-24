'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateDescriptionAction, suggestTagsAction } from '@/actions/ai';

export function ProductForm() {
  const { toast } = useToast();
  const [isGenerating, startTransition] = useTransition();
  
  const [formData, setFormData] = useState({
    name: '',
    flowerType: '',
    occasion: '',
    style: '',
    colorPalette: '',
    description: '',
    tags: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleGenerateDescription = () => {
    startTransition(async () => {
      const result = await generateDescriptionAction({
        productName: formData.name,
        flowerType: formData.flowerType,
        occasion: formData.occasion,
        style: formData.style,
        colorPalette: formData.colorPalette,
      });
      if (result.success && result.description) {
        setFormData((prev) => ({ ...prev, description: result.description }));
        toast({ title: 'Success', description: 'Description generated successfully.' });
      } else {
        toast({
          title: 'Error',
          description: result.error || 'Could not generate description.',
          variant: 'destructive',
        });
      }
    });
  };

  const handleSuggestTags = () => {
    startTransition(async () => {
        const result = await suggestTagsAction(formData.description);
        if (result.success && result.tags) {
            setFormData(prev => ({ ...prev, tags: result.tags.join(', ') }));
            toast({ title: 'Success', description: 'Tags suggested successfully.' });
        } else {
            toast({
                title: 'Error',
                description: result.error || 'Could not suggest tags.',
                variant: 'destructive',
            });
        }
    });
  };

  return (
    <div className="grid gap-4 md:grid-cols-3 md:gap-8">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Product Details</CardTitle>
            <CardDescription>
              Fill in the details for your new product.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input id="name" value={formData.name} onChange={handleInputChange} placeholder="e.g., Crimson Kiss Rose Bouquet" />
            </div>
            
            <div className="relative space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={formData.description} onChange={handleInputChange} rows={6} placeholder="A beautiful description of the product..." />
              <Button
                variant="outline"
                size="sm"
                className="absolute top-0 right-0"
                onClick={handleGenerateDescription}
                disabled={isGenerating}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                {isGenerating ? 'Generating...' : 'Generate with AI'}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="flowerType">Flower Type</Label>
                    <Input id="flowerType" value={formData.flowerType} onChange={handleInputChange} placeholder="e.g., Red Roses" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="occasion">Occasion</Label>
                    <Input id="occasion" value={formData.occasion} onChange={handleInputChange} placeholder="e.g., Anniversary, Romance" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="style">Style</Label>
                    <Input id="style" value={formData.style} onChange={handleInputChange} placeholder="e.g., Classic, Elegant" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="colorPalette">Color Palette</Label>
                    <Input id="colorPalette" value={formData.colorPalette} onChange={handleInputChange} placeholder="e.g., Deep Reds, Lush Greens" />
                </div>
            </div>

             <div className="relative space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input id="tags" value={formData.tags} onChange={handleInputChange} placeholder="e.g., classic, romance, red" />
               <Button
                variant="outline"
                size="sm"
                className="absolute top-0 right-0"
                onClick={handleSuggestTags}
                disabled={isGenerating || !formData.description}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                {isGenerating ? 'Suggesting...' : 'Suggest Tags'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Image Upload</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Image upload component will go here */}
            <div className="w-full h-48 border-2 border-dashed rounded-lg flex items-center justify-center text-muted-foreground">
                <p>Image uploader</p>
            </div>
          </CardContent>
        </Card>
        <Button size="lg" className="w-full mt-6">Save Product</Button>
      </div>
    </div>
  );
}
