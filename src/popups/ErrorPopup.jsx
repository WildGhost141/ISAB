import '../assets/css/components/popups/loading-popup.css';
import errorIcon from '../assets/img/icons/icon_error.svg';

export default function ErrorPopup({ params }) {
  const _params = params ?? {};

  return (
    <>
      <img className='error-icon' src={errorIcon} />
      <h2 className='error-msg'>{_params.msg ?? "An error has occurred!"}</h2>

      {
        _params.actions?.length > 0 ?
          <div className='error-action-container'>
            {
              _params.actions.map(a => (
                <button className='h-prim' style={a.style ?? {}} onClick={a.onAction}>{ a.label}</button>
              ))
            }
          </div>
        :
          null
      }
    </>
  )
}
