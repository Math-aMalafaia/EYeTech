
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { VisionTypeDetails as VisionTypeDetailsProps, VisionTypeData } from "@/lib/types/vision-types";
import Image from 'next/image';
import { ScrollArea } from "./ui/scroll-area";
import { DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { getDynamicFilter } from "./cone-simulator"; // Import the filter function

export function VisionTypeDetails({ details, visionTypeId }: { details: VisionTypeDetailsProps, visionTypeId: VisionTypeData['id'] }) {

    const getConeLevelsForPreset = (preset: VisionTypeData['id']) => {
        switch (preset) {
            case 'protanopia':
                return { l: 0, m: 100, s: 100 };
            case 'deuteranopia':
                return { l: 100, m: 0, s: 100 };
            case 'tritanopia':
                return { l: 100, m: 100, s: 0 };
            case 'normal':
            default:
                return { l: 100, m: 100, s: 100 };
        }
    };

    const filterStyle = getDynamicFilter(getConeLevelsForPreset(visionTypeId));

    return (
        <div className="flex flex-col h-full">
            <DialogHeader>
                <DialogTitle className="font-headline text-3xl font-bold tracking-tighter text-accent sm:text-4xl mb-2">{details.title}</DialogTitle>
                <DialogDescription className="sr-only">Detalhes sobre {details.title}</DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="what-is" className="flex-grow flex flex-col mt-4">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="what-is">O que é?</TabsTrigger>
                    <TabsTrigger value="in-practice">Na Prática</TabsTrigger>
                    <TabsTrigger value="simulation">Simulação</TabsTrigger>
                    <TabsTrigger value="curiosities">Curiosidades</TabsTrigger>
                </TabsList>
                <ScrollArea className="flex-grow mt-4 pr-4">
                    <TabsContent value="what-is">
                        <p className="text-muted-foreground whitespace-pre-wrap">{details.whatIs}</p>
                    </TabsContent>
                    <TabsContent value="in-practice">
                        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {details.inPractice.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </TabsContent>
                    <TabsContent value="simulation">
                         <Image
                            src={details.simulation.image}
                            alt={details.simulation.alt}
                            data-ai-hint={details.simulation.dataAiHint}
                            width={500}
                            height={375}
                            className="rounded-md object-cover aspect-video mx-auto"
                            style={filterStyle} // Apply the filter style here
                        />
                        <p className="text-center mt-2 text-sm text-muted-foreground">{details.simulation.caption}</p>
                    </TabsContent>
                    <TabsContent value="curiosities">
                         <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                            {details.curiosities.map((item, index) => <li key={index}>{item}</li>)}
                        </ul>
                    </TabsContent>
                </ScrollArea>
            </Tabs>
        </div>
    );
}
