/** Mini browser mock inside portfolio cards. */
export function FolioPreview({ url, rows = [], blocks = [], stats = [] }) {
  const renderChunk = (spec) => {
    const parts = spec.split(' ');
    const isTitle = parts.includes('t');
    const size = parts.filter((p) => p !== 't').join(' ');
    const className = ['mb', isTitle ? 't' : '', size].filter(Boolean).join(' ');
    return <span key={spec} className={className} />;
  };

  return (
    <div className="mini-browser">
      <div className="mini-bar">
        <i />
        <i />
        <i />
        <span className="murl">{url}</span>
      </div>
      <div className="mini-body">
        {rows.map((row, i) => (
          <div key={`r-${i}`} className="mrow">
            {row.map((chunk) => renderChunk(chunk))}
          </div>
        ))}
        {blocks.map((b) => renderChunk(b))}
        {stats.length > 0 && (
          <div className="stat3">
            {stats.map((st) => (
              <div key={st.b} className="st">
                <b>{st.b}</b>
                <span>{st.span}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}