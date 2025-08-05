import React, { useState, useEffect }  from "react";
import './detailPage.css';
import { useNavigate, useParams } from "react-router-dom";
import HeaderComponent from "../../components/headerComponent/headerComponent";
import FabComponent from '../../components/fabComponent/fabComponent';
import { getNote, archiveNote, deleteNote, unarchiveNote } from '../../services/api';
import { BiArchiveIn, BiArchiveOut } from "react-icons/bi";
import { MdDelete } from "react-icons/md";


function DetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [note, setNote] = useState({});
    const onDelete = () => {
        const actionDelete = async () => {
            const { error, data }  = await deleteNote(id);
            if (!error) {
                navigate('/');
            }
        };
        actionDelete();
    };

    const onArchived = () => {
        const actionArchived = async () => {
            const { error, data }  = await archiveNote(id);
            if (!error) {
                navigate('/');
            }
        };
        actionArchived();
    }

    const onArchivedOut = () => {
        const actionArchivedOut = async () => {
            const { error, data }  = await unarchiveNote(id);
            if (!error) {
                navigate('/');
            }
        };
        actionArchivedOut();
    }

    useEffect(() => {
        const fetchData = async () => {
            const { error, data }  = await getNote(id);
            console.log(data);
            if (!error) {
                setNote(data); // Memasukkan data ke dalam state notes
            }
        };
        fetchData();
    }, []);
    return (
        <>
            <HeaderComponent typeMenu="sub" />
            <aside className="aside aside--main">
                <FabComponent
                    title="Hapus Catatan"
                    icon={<MdDelete />}
                    onAction={onDelete}
                    typeFab="big" />
                <FabComponent
                    title={note.archived?"Non Arsipkan Catatan":"Arsipkan Catatan"}
                    icon={note.archived? <BiArchiveOut/>:<BiArchiveIn />}
                    onAction={note.archived? onArchivedOut : onArchived}
                    typeFab="small" />
            </aside>
            <section className="section__detail">
                <h4 className="section__title">{note.title}</h4>
                <p className="section_body">
                    {note.body}
                </p>
                <p className="section_body section_body--createdAt">{note.createdAt}</p>
            </section>
        </>
    )
};

export default DetailPage;