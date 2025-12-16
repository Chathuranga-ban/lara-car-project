import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Megaphone } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { route } from 'ziggy-js';



const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Job Inventory',
        href: '/inventory',
    },

];

interface Inventory {
    id: number;
    car_model: string;
    service_type: string;
    price: number;
    description: string;
}

interface PageProps {
    flash: {
        message?: string;
    },
    inventories: Inventory[];
}

export default function Index() {

    const { inventories, flash } = usePage().props as PageProps;

    const {processing, delete: destroy} = useForm();

    const handleDelete = (id: number, car_model: string) => {
        if (confirm(`Are you sure you want to delete the job for ${car_model}?`)) {
            destroy(route('inventory.destroy', id));
    }
}

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Inventory" />
            <div className='m-4'>
                <Link href="/inventory/create"><Button>Create a Job</Button></Link>
            </div>
            <div className="p-4 m-4 border rounded-lg">
                <div>
                    {flash.message && (
                        <Alert>
                            <Megaphone className="h-4 w-4" />
                            <AlertTitle>Notification</AlertTitle>
                            <AlertDescription>
                                {flash.message}
                            </AlertDescription>
                        </Alert>
                    )}
                </div>
            </div>
            {inventories.length > 0 && (
                <div className="p-4 m-4 border rounded-lg">
                    <Table>
                        <TableCaption>A list of your recent Jobs.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>Car Model</TableHead>
                                <TableHead>Service Type</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {inventories.map((inventory) => (
                                <TableRow>
                                    <TableCell className="font-medium">{inventory.id}</TableCell>
                                    <TableCell>{inventory.car_model}</TableCell>
                                    <TableCell>{inventory.service_type}</TableCell>
                                    <TableCell>{inventory.price}</TableCell>
                                    <TableCell>{inventory.description}</TableCell>
                                    <TableCell className="text-center space-x-2">
                                        <Link href={route('inventory.edit', inventory.id)}><Button className='bg-slate-600 hover:bg-slate-700 text-w'>Edit</Button></Link>
                                        <Button disabled={processing} onClick={() => handleDelete(inventory.id, inventory.car_model)} className='bg-red-500 hover:bg-red-600'>Delete</Button>
                                    </TableCell>
                                </TableRow>
                            ))}

                        </TableBody>
                    </Table>
                </div>

            )}
        </AppLayout>
    );
}
