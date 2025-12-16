import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { OctagonAlert } from 'lucide-react';
import { useForm } from '@inertiajs/react';



interface Inventory {
    id: number;
    car_model: string;
    service_type: string;
    price: number;
    description: string;
}
interface Props {
    inventory: Inventory;
}

export default function Edit({inventory} : Props) {
    const { data, setData, put, processing, errors } = useForm({
        car_model: inventory.car_model,
        service_type: inventory.service_type,
        price: inventory.price,
        description: inventory.description,
    });

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('inventory.update', inventory.id));
        
    };

    return (
        <AppLayout breadcrumbs={[{title: 'Edit a Job', href: '/inventory/${inventory.id}/edit'}]}>
            <Head title="Update the Job" />
            <div className="w-8/12 p-4 m-4 border rounded-lg">
                <form onSubmit={handleUpdate} className="space-y-4">
                    {/* Display validation errors */}
                    {Object.keys(errors).length > 0 && (
                        <Alert>
                            <OctagonAlert className="h-4 w-4" />
                            <AlertTitle>Error!</AlertTitle>
                            <AlertDescription>
                                <ul className="list-disc pl-4">
                                    {Object.values(errors).map((error, index) => (
                                        <li key={index}>{error}</li>
                                    ))}
                                </ul>
                            </AlertDescription>
                        </Alert>
                    )}

                    <div className="gap-0 mb-4">
                        <Label htmlFor="car_model">Car Model</Label>
                        <Input
                            placeholder="Model of the Car"
                            value={data.car_model}
                            onChange={(e) => setData('car_model', e.target.value)}
                        />
                    </div>

                    <div className="gap-0 mb-4">
                        <Label htmlFor="service_type">Service Type</Label>
                        <Input
                            placeholder="Service Type"
                            value={data.service_type}
                            onChange={(e) => setData('service_type', e.target.value)}
                        />
                    </div>

                    <div className="gap-0 mb-4">
                        <Label htmlFor="price">Price</Label>
                        <Input
                            type="number"
                            step="100"
                            placeholder="Price"
                            value={data.price}
                            onChange={(e) => setData('price', Number(e.target.value))}
                        />
                    </div>

                    <div className="gap-0 mb-4">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            placeholder="Date & Comments"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                        />
                    </div>

                    <Button type="submit" disabled={processing}>
                        Update Job
                    </Button>
                </form>
            </div>
        </AppLayout>
    );
}
