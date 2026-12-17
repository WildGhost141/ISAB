import checkIcon from '../assets/img/icons/icon_check.svg';

export default function SuccessPopup({ params }) {
  const _params = params ?? {};

  return (
    <>
      <img className='error-icon' src={checkIcon} />
      <h2 className='error-msg'>{_params.msg ?? "Success!"}</h2>

      {
        _params.actions?.length > 0 ?
          <div className='error-action-containerr'>
            {
              _params.actions.map(a => (
                <button className='h-prim' style={a.style} onClick={a.onAction}>{ a.label }</button>
              ))
            }
          </div>
        :
          null
      }
    </>
  )
}
