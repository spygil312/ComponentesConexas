interface WorkAreaProps {
    children: React.ReactNode;
}

function WorkArea({ children }: WorkAreaProps) {
    return(
        <main className="work-area">
            {children}
        </main>
    );
}

export default WorkArea;