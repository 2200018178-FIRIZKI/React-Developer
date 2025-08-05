import React, { useState, useEffect } from "react";
import './homePage.css';
import HeaderComponent from "../../components/headerComponent/headerComponent";
import FabComponent from "../../components/fabComponent/fabComponent";
import LoadingComponent from "../../components/loadingComponent/loadingComponent";
import UnorderedListComponent from "../../components/unorderedListComponent/unorderedListComponent";
import { IoAdd } from "react-icons/io5";
import { BiArchiveIn } from "react-icons/bi";
import { getActiveNotes, getAccessToken } from '../../services/api';

function HomePage() {
    const [notes, setNotes] = useState([]); // State untuk menyimpan data catatan
    useEffect(() => {
        async function fetchData() {
            const { error, data } = await getActiveNotes();
            if (!error) {
                setNotes(data);
            }
        };
        fetchData();
    }, []);


    return (
        <>
            <HeaderComponent typeMenu="main" />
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
    );
};

export default HomePage;