import React, { useState, useEffect } from "react";
import './archivedPage.css';
import HeaderComponent from "../../components/headerComponent/headerComponent";
import FabComponent from "../../components/fabComponent/fabComponent";
import LoadingComponent from "../../components/loadingComponent/loadingComponent";
import UnorderedListComponent from "../../components/unorderedListComponent/unorderedListComponent";
import { getArchivedNotes } from '../../services/api';
import { IoAdd } from "react-icons/io5";
import { BiArchiveIn } from "react-icons/bi";

function ArchivedPage() {
    const [notes, setNotes] = useState([]); // State untuk menyimpan data catatan

    useEffect(() => {
        async function fetchData() {
            const { error, data } = await getArchivedNotes();
            if (!error) {
                setNotes(data); // Memasukkan data ke dalam state notes
            }
        }

        fetchData();
    }, []);

    return (
        <>
            <HeaderComponent typeMenu="sub" />
            <main className="main">
                <aside className="aside aside--main">
                    <FabComponent
                        title="Tambah Catatan"
                        icon={<IoAdd />}
                        path="/addNote"
                        typeFab="big"
                    />
                    <FabComponent
                        title="Ke Halaman Arsip"
                        icon={<BiArchiveIn />}
                        path="/archived"
                        typeFab="small"
                    />
                </aside>
                {notes.length === 0 ? <LoadingComponent /> : <UnorderedListComponent title="catatan" notes={notes} />}
            </main>
        </>
    )
};

export default ArchivedPage;