
"use client";

import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Network, Server, Router, ServerCog, Laptop } from 'lucide-react';
import { cn } from '@/lib/utils';

const deviceIcons: { [key: string]: React.ReactNode } = {
  Router: <Router className="h-8 w-8" />,
  Switch: <ServerCog className="h-8 w-8" />,
  Server: <Server className="h-8 w-8" />,
  PC: <Laptop className="h-8 w-8" />,
};

type Device = {
  id: string;
  name: string;
  type: string;
  icon: React.ReactNode;
};

const initialDevices: Device[] = [
  { id: 'dev-1', name: 'Router-1', type: 'Router', icon: deviceIcons.Router },
  { id: 'dev-2', name: 'Switch-1', type: 'Switch', icon: deviceIcons.Switch },
  { id: 'dev-3', name: 'Server-1', type: 'Server', icon: deviceIcons.Server },
  { id: 'dev-4', name: 'PC-1', type: 'PC', icon: deviceIcons.PC },
  { id: 'dev-5', name: 'PC-2', type: 'PC', icon: deviceIcons.PC },
];

export function InteractiveSimulation() {
  const [toolboxDevices, setToolboxDevices] = useState(initialDevices);
  const [canvasDevices, setCanvasDevices] = useState<Device[]>([]);

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    if (!destination) {
      return;
    }

    if (source.droppableId === 'toolbox' && destination.droppableId === 'canvas') {
      const newDevice = { ...toolboxDevices[source.index], id: `${toolboxDevices[source.index].id}-clone-${new Date().getTime()}` };
      const newCanvasDevices = Array.from(canvasDevices);
      newCanvasDevices.splice(destination.index, 0, newDevice);
      setCanvasDevices(newCanvasDevices);
    } else if (source.droppableId === 'canvas' && destination.droppableId === 'canvas') {
        const items = Array.from(canvasDevices);
        const [reorderedItem] = items.splice(source.index, 1);
        items.splice(destination.index, 0, reorderedItem);
        setCanvasDevices(items);
    }
  };

  const resetSimulation = () => {
    setCanvasDevices([]);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <Droppable droppableId="toolbox" isDropDisabled={true}>
          {(provided, snapshot) => (
            <Card
              ref={provided.innerRef}
              {...provided.droppableProps}
              className='lg:col-span-1'
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-xl"><Network className="h-5 w-5" /> Toolbox</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">Drag perangkat ke area simulasi.</p>
                {toolboxDevices.map((device, index) => (
                  <Draggable key={device.id} draggableId={device.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={cn(
                            "flex items-center gap-3 rounded-lg border bg-card p-3 shadow-sm",
                            snapshot.isDragging ? 'border-primary shadow-lg' : ''
                        )}
                      >
                        {device.icon}
                        <span className="font-medium">{device.name}</span>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </CardContent>
            </Card>
          )}
        </Droppable>

        <Droppable droppableId="canvas">
          {(provided, snapshot) => (
            <Card
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={cn(
                'lg:col-span-3',
                snapshot.isDraggingOver ? 'bg-primary/10' : ''
              )}
            >
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-headline text-xl">Area Simulasi</CardTitle>
                <Button variant="outline" size="sm" onClick={resetSimulation}>Reset</Button>
              </CardHeader>
              <CardContent
                className="min-h-[400px] rounded-lg border-2 border-dashed bg-secondary/50 p-4"
              >
                {canvasDevices.length === 0 && !snapshot.isDraggingOver && (
                    <div className="flex h-full items-center justify-center">
                        <p className="text-muted-foreground">Drop perangkat di sini untuk memulai</p>
                    </div>
                )}
                 <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {canvasDevices.map((device, index) => (
                    <Draggable key={device.id} draggableId={device.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={cn(
                            "flex flex-col items-center gap-2 rounded-lg border bg-card p-4 text-center shadow-sm",
                            snapshot.isDragging ? 'ring-2 ring-primary' : ''
                          )}
                        >
                          {device.icon}
                          <span className="text-xs font-medium">{device.name}</span>
                        </div>
                      )}
                    </Draggable>
                  ))}
                </div>
                {provided.placeholder}
              </CardContent>
            </Card>
          )}
        </Droppable>
      </div>
    </DragDropContext>
  );
}
