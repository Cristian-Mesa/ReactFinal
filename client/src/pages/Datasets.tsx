import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import type { Dataset, InsertDataset } from "@shared/schema";
import { Database, Plus, Edit2, Trash2, Rocket, Orbit, Satellite } from "lucide-react";

const datasetTypes = [
  "Planet",
  "Moon",
  "Asteroid",
  "Comet",
  "Star",
  "Galaxy",
  "Nebula",
  "Mission",
  "Spacecraft",
  "Station",
] as const;

const formSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  type: z.string().min(1, "Type is required"),
  description: z.string().min(1, "Description is required"),
  discoveryDate: z.string().optional(),
  distanceFromEarth: z.string().optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
});

type FormData = z.infer<typeof formSchema>;

export default function Datasets() {
  const { toast } = useToast();
  const [editingDataset, setEditingDataset] = useState<Dataset | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch datasets
  const { data: datasets, isLoading } = useQuery<Dataset[]>({
    queryKey: ["/api/datasets"],
  });

  // Form setup
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      type: "",
      description: "",
      discoveryDate: "",
      distanceFromEarth: "",
      imageUrl: "",
    },
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: async (data: InsertDataset) => {
      await apiRequest("POST", "/api/datasets", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/datasets"] });
      toast({ title: "Dataset created", description: "New dataset has been added successfully." });
      resetForm();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create dataset.", variant: "destructive" });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: InsertDataset }) => {
      await apiRequest("PATCH", `/api/datasets/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/datasets"] });
      toast({ title: "Dataset updated", description: "Dataset has been updated successfully." });
      resetForm();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update dataset.", variant: "destructive" });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/datasets/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/datasets"] });
      toast({ title: "Dataset deleted", description: "Dataset has been removed." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete dataset.", variant: "destructive" });
    },
  });

  const resetForm = () => {
    form.reset({
      name: "",
      type: "",
      description: "",
      discoveryDate: "",
      distanceFromEarth: "",
      imageUrl: "",
    });
    setEditingDataset(null);
    setShowForm(false);
  };

  const handleEdit = (dataset: Dataset) => {
    setEditingDataset(dataset);
    form.reset({
      name: dataset.name,
      type: dataset.type,
      description: dataset.description,
      discoveryDate: dataset.discoveryDate || "",
      distanceFromEarth: dataset.distanceFromEarth || "",
      imageUrl: dataset.imageUrl || "",
    });
    setShowForm(true);
  };

  const onSubmit = (data: FormData) => {
    const submitData: InsertDataset = {
      name: data.name,
      type: data.type,
      description: data.description,
      discoveryDate: data.discoveryDate || null,
      distanceFromEarth: data.distanceFromEarth || null,
      imageUrl: data.imageUrl || null,
    };

    if (editingDataset) {
      updateMutation.mutate({ id: editingDataset.id, data: submitData });
    } else {
      createMutation.mutate(submitData);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "mission":
      case "spacecraft":
        return <Rocket className="w-4 h-4" />;
      case "station":
      case "satellite":
        return <Satellite className="w-4 h-4" />;
      default:
        return <Orbit className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2" data-testid="text-datasets-title">
              <Database className="inline-block w-8 h-8 mr-3 text-primary" />
              Space Datasets
            </h1>
            <p className="text-muted-foreground">
              Explore and contribute to our collection of space objects and missions
            </p>
          </div>
          {!showForm && (
            <Button
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
              className="gap-2"
              data-testid="button-add-dataset"
            >
              <Plus className="w-4 h-4" />
              Add Dataset
            </Button>
          )}
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Table Section */}
          <div className={showForm ? "lg:col-span-3" : "lg:col-span-5"}>
            <Card className="glass overflow-hidden">
              {isLoading ? (
                <div className="p-6 space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : datasets && datasets.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="hidden md:table-cell">Discovery Date</TableHead>
                        <TableHead className="hidden lg:table-cell">Distance</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {datasets.map((dataset) => (
                        <TableRow key={dataset.id} data-testid={`row-dataset-${dataset.id}`}>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              {getTypeIcon(dataset.type)}
                              <span data-testid={`text-name-${dataset.id}`}>{dataset.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                              {dataset.type}
                            </span>
                          </TableCell>
                          <TableCell className="hidden md:table-cell font-mono text-sm text-muted-foreground">
                            {dataset.discoveryDate || "-"}
                          </TableCell>
                          <TableCell className="hidden lg:table-cell font-mono text-sm text-muted-foreground">
                            {dataset.distanceFromEarth || "-"}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleEdit(dataset)}
                                data-testid={`button-edit-${dataset.id}`}
                              >
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-destructive hover:text-destructive"
                                    data-testid={`button-delete-${dataset.id}`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="glass">
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Delete dataset?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This will permanently delete "{dataset.name}". This action cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => deleteMutation.mutate(dataset.id)}
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Database className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">No datasets yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start building your space database by adding the first entry.
                  </p>
                  <Button
                    onClick={() => setShowForm(true)}
                    className="gap-2"
                    data-testid="button-add-first-dataset"
                  >
                    <Plus className="w-4 h-4" />
                    Add First Dataset
                  </Button>
                </div>
              )}
            </Card>
          </div>

          {/* Form Section */}
          {showForm && (
            <div className="lg:col-span-2">
              <Card className="p-6 glass sticky top-24" data-testid="card-dataset-form">
                <h2 className="font-display text-xl font-semibold mb-6">
                  {editingDataset ? "Edit Dataset" : "Add New Dataset"}
                </h2>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., Europa" {...field} data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Type</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-type">
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {datasetTypes.map((type) => (
                                <SelectItem key={type} value={type}>
                                  {type}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe this space object or mission..."
                              className="resize-none"
                              rows={3}
                              {...field}
                              data-testid="textarea-description"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="discoveryDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Discovery Date (optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., 1610" {...field} data-testid="input-discovery-date" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="distanceFromEarth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Distance from Earth (optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g., 628.3 million km" {...field} data-testid="input-distance" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="imageUrl"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Image URL (optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="https://..." {...field} data-testid="input-image-url" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex gap-3 pt-4">
                      <Button
                        type="submit"
                        className="flex-1"
                        disabled={createMutation.isPending || updateMutation.isPending}
                        data-testid="button-submit-form"
                      >
                        {createMutation.isPending || updateMutation.isPending
                          ? "Saving..."
                          : editingDataset
                          ? "Update"
                          : "Create"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={resetForm}
                        data-testid="button-cancel-form"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </Form>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
