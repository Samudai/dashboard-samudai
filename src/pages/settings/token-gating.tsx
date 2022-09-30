import React, { useState } from 'react';
import SettingsLayout from 'root/layouts/settings/settings.layout';
import TokenGatingList from 'components/@pages/settings/TokenGatingList';
import chainData from 'components/@pages/settings/utils/chain';
import { getDefaultTokenGateForm } from 'components/@pages/settings/utils/getDefaultTokenGateForm';
import {
  ChainType,
  TokenGateFormData,
  TokenType,
} from 'components/@pages/settings/utils/types';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import Switch from 'ui/Switch/Switch';
import styles from 'styles/pages/token-gating.module.scss';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import SettingsDone from 'components/@pages/settings/popups/SettingsDone';
import usePopup from 'hooks/usePopup';

interface TokenGatingProps {}

const TokenGating: React.FC<TokenGatingProps> = () => {
  const [formData, setFormData] = useState<TokenGateFormData>(getDefaultTokenGateForm());
  const donePopup = usePopup();

  const handleTokenGatting = () => {
    setFormData({ ...getDefaultTokenGateForm(), tokenGatting: !formData.tokenGatting });
  };

  const handleChain = (chain: ChainType) => {
    setFormData({ ...formData, tokenType: null, chain });
  };

  const handleType = (tokenType: TokenType) => {
    setFormData({ ...formData, tokenType });
  };

  const handleInput = (name: keyof typeof formData) => {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [name]: e.target.value });
    };
  };

  const handleSubmit = () => {
    donePopup.open();
  }

  const chainTypes = chainData.find((c) => c.chain.name === formData.chain?.name);

  return (
    <SettingsLayout>
      <div className={styles.root}>
        <TokenGatingList>
          <TokenGatingList.Item active>
            <div className={styles.gatting} onClick={handleTokenGatting}>
              <p className={styles.gattingName}>Enable token gate</p>
              <Switch className={styles.gattingSwitch} active={formData.tokenGatting} />
            </div>
          </TokenGatingList.Item>
          <TokenGatingList.Item active={formData.tokenGatting}>
            <Select className={styles.select} closeClickItem closeClickOuside>
              <Select.Button
                className={styles.selectBtn}
                data-choosed={formData.chain !== null}
                arrow
              >
                <div className={styles.selectItemContent}>
                  {formData.chain ? formData.chain.name : 'Chain Type'}
                </div>
              </Select.Button>
              <Select.List className={styles.selectList} maxShow={5}>
                {chainData.map((chain) => (
                  <Select.Item
                    className={styles.selectItem}
                    onClick={handleChain.bind(null, chain.chain)}
                    data-active={formData.chain?.name === chain.chain.name}
                    key={chain.chain.name}
                  >
                    <div className={styles.selectItemContent}>{chain.chain.name}</div>
                  </Select.Item>
                ))}
              </Select.List>
            </Select>
          </TokenGatingList.Item>
          <TokenGatingList.Item active={!!(formData.chain && chainTypes)}>
            <Select className={styles.select} closeClickItem closeClickOuside>
              <Select.Button
                className={styles.selectBtn}
                data-choosed={formData.tokenType !== null}
                arrow
              >
                <div className={styles.selectItemContent}>
                  {formData.tokenType ? formData.tokenType.name : 'Token Type'}
                </div>
              </Select.Button>
              <Select.List className={styles.selectList} maxShow={5}>
                {chainTypes?.token_type.map((type) => (
                  <Select.Item
                    className={styles.selectItem}
                    onClick={handleType.bind(null, type)}
                    data-active={formData.chain?.name === type.name}
                    key={type.name}
                  >
                    <div className={styles.selectItemContent}>{type.name}</div>
                  </Select.Item>
                ))}
              </Select.List>
            </Select>
            {formData.tokenType?.requiredContractAdderess && (
              <Input
                title="Enter the contract address"
                value={formData.contractAddress}
                onChange={handleInput('contractAddress')}
                className={styles.input}
              />
            )}
            {formData.tokenType?.requiredMinValue && (
              <Input
                title={'Enter the minimum value ' + formData.tokenType.name}
                value={formData.minValue}
                onChange={handleInput('minValue')}
                className={styles.input}
              />
            )}
          </TokenGatingList.Item>
        </TokenGatingList>
        {formData.tokenType && (
          <div className={styles.controls}>
            <Button color="green" className={styles.submitBtn} onClick={handleSubmit}>
              <span>Submit</span>
            </Button>
          </div>
        )}
      </div>
      <PopupBox active={donePopup.active} onClose={donePopup.close}>
        <SettingsDone onClose={donePopup.close} />
      </PopupBox>
    </SettingsLayout>
  );
};

export default TokenGating;
