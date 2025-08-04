import SidebarMenu from "../component/SidebarMenu";
import ViewKelas from "../component/ViewKelas";
import AppLayout from "../layouts/AppLayout";

export default function Kelas() {
    return(
        <>
        <AppLayout>
            <ViewKelas />
        </AppLayout>
        </>
    )
}