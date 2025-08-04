import SidebarMenu from "../component/SidebarMenu";
import ViewSiswa from "../component/ViewSiswa";
import AppLayout from "../layouts/AppLayout";

export default function Siswa() {
    return(
        <>
        <AppLayout>
            <ViewSiswa />
        </AppLayout>
        </>
    )
}