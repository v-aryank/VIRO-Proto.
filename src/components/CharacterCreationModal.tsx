import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { X, Sparkles, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CharacterCreationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (name: string, description: string, traits: string[]) => void;
}

const CharacterCreationModal = ({ isOpen, onClose, onCreate }: CharacterCreationModalProps) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [traits, setTraits] = useState("");

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim() && description.trim()) {
            const traitList = traits.split(",").map(t => t.trim()).filter(t => t !== "");
            onCreate(name.trim(), description.trim(), traitList.length > 0 ? traitList : ["Custom"]);
            setName("");
            setDescription("");
            setTraits("");
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-fade-in">
            <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-primary to-blue-500" />

                <div className="flex justify-between items-center p-6 border-b border-border/50">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-primary" />
                        </div>
                        <h2 className="text-xl font-bold text-foreground">Initialize New Character</h2>
                    </div>
                    <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
                        <X className="w-5 h-5 text-muted-foreground" />
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground ml-1">Character Name</label>
                        <Input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Neo, Seraphina, The Architect"
                            className="bg-muted/30 border-border/50 focus:border-primary transition-all text-lg font-semibold"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground ml-1">Qualities & Powers (Description)</label>
                        <Textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Describe the nature, focus, and capabilities of this intelligence state..."
                            className="min-h-[120px] bg-muted/30 border-border/50 focus:border-primary transition-all resize-none"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground ml-1">Traits (comma separated)</label>
                        <Input
                            value={traits}
                            onChange={(e) => setTraits(e.target.value)}
                            placeholder="e.g. Speed, Precision, Adaptability"
                            className="bg-muted/30 border-border/50 focus:border-primary transition-all"
                        />
                    </div>

                    <div className="pt-4 flex gap-3">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={onClose}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={!name.trim() || !description.trim()}
                            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/20"
                        >
                            <Wand2 className="w-4 h-4 mr-2" />
                            Generate State
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CharacterCreationModal;
