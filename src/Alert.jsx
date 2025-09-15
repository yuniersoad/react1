export function Alert(props) {

return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ marginRight: '10px' }}>
            <span role="img" aria-label={
                    props.type === 'warning'
                        ? 'Warning'
                        : 'Information'
                }>
                {props.type === 'warning' ? '⚠️' : 'ℹ️'}
            </span>
            <span>{props.heading}</span>
        </div>
        <div>{props.children}</div>
    </div>
);
}