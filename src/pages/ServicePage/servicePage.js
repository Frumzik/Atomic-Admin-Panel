import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import './servicePage.css';
import LeftSideBar from '../../components/leftSideBar/LeftSideBar';
import TopBar from '../../components/topBar2/TopBar2';

import AddIcon from '../../assets/icons/add-service.svg';
import ChangeIcon from '../../assets/icons/change-service.svg';
import DeleteIcon from '../../assets/icons/delete-service.svg';

import ServiceTile from '../../components/service/ServiceTile/ServiceTile';
import AddEditModal from '../../components/modals/addEditModal/AddEditModal';
import ConfirmModal from '../../components/modals/ConfirmModal/ConfirmModal';

import useCollection from '../../hooks/useCollection';

const pathToKey = (pathname) => {
  if (pathname.includes('/category')) return 'category';
  if (pathname.includes('/technology')) return 'technology';
  return 'service';
};
const Service = () => {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const key = pathToKey(pathname);
    const { items, loading, add, patch, remove } = useCollection(key);


    const [mode, setMode] = useState('idle');
    const [current, setCurrent] = useState(null);
    const canPick = useMemo(() => mode === 'edit' || mode === 'delete', [mode]);

    const onAdd = () => { setMode('add'); setCurrent(null); };
    const onEditMode = () => setMode(mode === 'edit' ? 'idle' : 'edit');
    const onDeleteMode = () => setMode(mode === 'delete' ? 'idle' : 'delete');

    const pick = (it) => { if (mode==='edit'||mode==='delete') setCurrent(it); };

    const createItem = async (payload) => { await add(payload); closeModal(); };
    const updateItem = async (payload) => { await patch(current.id, payload); closeModal(); };
    const removeItem = async () => { await remove(current.id); closeModal(); };

    const closeModal = () => { setMode('idle'); setCurrent(null); };

    return (
        <div className="layout-service">
        <LeftSideBar />

        <div className="layout__main-service">
            <TopBar
            tabs={[
                { label: 'Услуга', to: '/service' },
                { label: 'Категория', to: '/category' },
                { label: 'Технология', to: '/technology' },
            ]}
            extraRightContent={
                <>
                <button
                    className="btn btn--primary"
                    onClick={() => navigate("/auth")}
                >
                    Выйти
                </button>
                </>
            }
            />

            <div className="layout__content-service">
            <div className="container-service">
                <div className="container-icons">
                <button className={`icon-btn ${mode==='add'?'active':''}`} onClick={onAdd}>
                    <img src={AddIcon} alt="Добавить" />
                </button>
                <button className={`icon-btn ${mode==='edit'?'active':''}`} onClick={onEditMode}>
                    <img src={ChangeIcon} alt="Редактировать" />
                </button>
                <button className={`icon-btn ${mode==='delete'?'active':''}`} onClick={onDeleteMode}>
                    <img src={DeleteIcon} alt="Удалить" />
                </button>
                </div>

                    <div className="card-service custom-scroll">
                    
                        {loading ? 'Загрузка…' : (
                    <div className="tiles-grid">
                    {items.map(it => (
                        <ServiceTile key={it.id} item={it} active={canPick} onClick={() => pick(it)} />
                    ))}
                    </div>
                )}
                </div>
            </div>
            </div>
        </div>

        {mode === 'add'    && <AddEditModal mode="add"  onSave={createItem} onClose={closeModal} withIcon/>}
        {mode === 'edit'   && current && <AddEditModal mode="edit" initial={current} onSave={updateItem} onClose={closeModal} withIcon/>}
        {mode === 'delete' && current && <ConfirmModal onOk={removeItem} onClose={closeModal} />}
    </div>
    );
    };

export default Service;
