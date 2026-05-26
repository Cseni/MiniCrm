import { useEffect, useState } from "react";

type Request = {
    id: number;
    clientName: string;
    phone: string;
    status: string;
    comment: string;
    createdAt: string;
};

const API_URL = "http://localhost:8080/api/Requests";

function App() {
    const [requests, setRequests] = useState<Request[]>([]);

    const [clientName, setClientName] = useState("");
    const [phone, setPhone] = useState("");
    const [status, setStatus] = useState("New");
    const [comment, setComment] = useState("");
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("");

    const loadRequests = () => {
        const params = new URLSearchParams();

        if (search.trim() !== "") {
            params.append("search", search);
        }

        if (filterStatus !== "") {
            params.append("status", filterStatus);
        }

        const url = `${API_URL}?${params.toString()}`;

        fetch(url)
            .then((response) => response.json())
            .then((data) => setRequests(data))
            .catch((error) => console.error(error));
    };

    useEffect(() => {
        loadRequests();
    }, []);

    const deleteRequest = async (id: number) => {
        const confirmed = confirm("Вы уверены, что хотите удалить эту заявку?");

        if (!confirmed) {
            return;
        }

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            alert("Ошибка при удалении");
            return;
        }

        loadRequests();
    };

    const updateStatus = async (request: Request, newStatus: string) => {
        const updatedRequest = {
            ...request,
            status: newStatus,
        };

        const response = await fetch(`${API_URL}/${request.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedRequest),
        });

        if (!response.ok) {
            alert("Ошибка при изменении статуса");
            return;
        }

        loadRequests();
    };

    const createRequest = async (event: React.FormEvent) => {
        event.preventDefault();

        const newRequest = {
            clientName,
            phone,
            status,
            comment,
        };

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newRequest),
        });

        if (!response.ok) {
            alert("Ошибка при создании заявки");
            return;
        }

        setClientName("");
        setPhone("");
        setStatus("New");
        setComment("");

        loadRequests();
    };


    return (
        <div className="container">
            <div className="header">
                <h1>Mini CRM</h1>
                <p>Управление заявками клиентов</p>
            </div>

            <div className="card">
                <h2>Создать заявку</h2>

                <form onSubmit={createRequest}>
                    <div className="form-grid">
                        <input
                            placeholder="Имя клиента"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                        />

                        <input
                            placeholder="Телефон"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />

                        <select value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="New">New</option>
                            <option value="InProgress">InProgress</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>

                        <input
                            placeholder="Комментарий"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                        />
                    </div>

                    <div className="actions">
                        <button className="btn-primary" type="submit">
                            Создать заявку
                        </button>
                    </div>
                </form>
            </div>

            <div className="card">
                <h2>Поиск и фильтр</h2>

                <div className="filters">
                    <input
                        placeholder="Поиск по имени"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="">Все статусы</option>
                        <option value="New">New</option>
                        <option value="InProgress">InProgress</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>

                    <button className="btn-primary" onClick={loadRequests}>
                        Применить
                    </button>

                    <button
                        className="btn-secondary"
                        onClick={() => {
                            setSearch("");
                            setFilterStatus("");
                            setTimeout(loadRequests, 0);
                        }}
                    >
                        Сбросить
                    </button>
                </div>
            </div>

            <div className="card">
                <h2>Список заявок</h2>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Клиент</th>
                                <th>Телефон</th>
                                <th>Статус</th>
                                <th>Комментарий</th>
                                <th>Действия</th>
                            </tr>
                        </thead>

                        <tbody>
                            {requests.map((request) => (
                                <tr key={request.id}>
                                    <td>{request.id}</td>
                                    <td>{request.clientName}</td>
                                    <td>{request.phone}</td>
                                    <td>
                                        <select
                                            value={request.status}
                                            onChange={(e) => updateStatus(request, e.target.value)}
                                        >
                                            <option value="New">New</option>
                                            <option value="InProgress">InProgress</option>
                                            <option value="Completed">Completed</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                    <td>{request.comment}</td>
                                    <td>
                                        <button
                                            className="btn-danger"
                                            onClick={() => deleteRequest(request.id)}
                                        >
                                            Удалить
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default App;